import React, { memo, useCallback, useEffect, useRef, useState } from "react";

import {
  Dimensions,
  Modal,
  Image as RNImage,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";

import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { captureRef } from "react-native-view-shot";

import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";
import { useToast } from "../../providers/ToastProvider";
import { MixAndMatchType } from "../../types/OutfitType";
import { Ionicons } from "@expo/vector-icons";

const { width: screenWidth } = Dimensions.get("window");
const CANVAS_WIDTH = screenWidth - 40;
const CANVAS_HEIGHT = 400;

interface OutfitCanvaComponentProps {
  selectedClothingItems: MixAndMatchType;
  visible: boolean;
  onClose: () => void;
  onUpdate: (uri: string, selectedItems: MixAndMatchType) => void;
}

const OutfitCanvaComponent = ({
  selectedClothingItems,
  visible,
  onClose,
  onUpdate,
}: OutfitCanvaComponentProps) => {
  const canvasRef = useRef<View>(null);
  const [clothingPositions, setClothingPositions] = useState<any>([]);
  // Provider
  const { handleErrorResponse } = useToast();

  const canvasPositionX = useSharedValue(0);
  const canvasPositionY = useSharedValue(0);

  useEffect(() => {
    if (visible && canvasRef.current) {
      const timer = setTimeout(() => {
        canvasRef.current?.measure((fx, fy, w, h, px, py) => {
          canvasPositionX.value = px;
          canvasPositionY.value = py;
        });
      }, 300); // Delay to allow modal animation to complete
      return () => clearTimeout(timer);
    }
  }, [visible]);

  const initializingClothingPositions = useCallback(() => {
    const positions = Object.entries(selectedClothingItems)
      .filter(([key, item]) => item && item.imageUrl) // Filter out null/undefined items
      .map(([key, item], index) => {
        // Random offsets within a "short distance" range (e.g. -20 to +20 px)
        const offsetX = Math.floor(Math.random() * 40 - 20);
        const offsetY = Math.floor(Math.random() * 40 - 20);

        return {
          id: item.id,
          url: item.imageUrl,
          centerX: 160 + offsetX, // base center position with random shift (100 + 60)
          centerY: 160 + offsetY,
          width: 120,
          height: 120,
          scale: 1,
          rotate: 0,
          selected: false,
          zIndex: index,
        };
      });

    setClothingPositions(positions);
  }, [selectedClothingItems]);

  useEffect(() => {
    initializingClothingPositions();
  }, [selectedClothingItems, initializingClothingPositions]);

  // Create draggable clothing items using regular Views instead of Canvas
  const DraggableClothingItem = ({
    item,
    onBringToFront,
    onToggleSelect,
    onItemUpdate,
  }: any) => {
    const centerX = useSharedValue(item.centerX);
    const centerY = useSharedValue(item.centerY);
    const translateX = useSharedValue(item.centerX - item.width / 2);
    const translateY = useSharedValue(item.centerY - item.height / 2);
    const scale = useSharedValue(item.scale);
    const rotate = useSharedValue(item.rotate);
    const dragScale = useSharedValue(1);
    const savedCenterX = useSharedValue(item.centerX);
    const savedCenterY = useSharedValue(item.centerY);
    const savedScale = useSharedValue(0);
    const savedRotate = useSharedValue(0);
    const savedAngle = useSharedValue(0);
    const savedDistance = useSharedValue(0);
    const isGesturing = useSharedValue(false);

    // Update shared values when item changes externally (e.g., reset)
    useEffect(() => {
      if (!isGesturing.value) {
        centerX.value = item.centerX;
        centerY.value = item.centerY;
        translateX.value = item.centerX - item.width / 2;
        translateY.value = item.centerY - item.height / 2;
        scale.value = item.scale;
        rotate.value = item.rotate;
        savedCenterX.value = item.centerX;
        savedCenterY.value = item.centerY;
      }
    }, [item.centerX, item.centerY, item.scale, item.rotate, isGesturing]);

    const panGesture = Gesture.Pan()
      .onStart(() => {
        isGesturing.value = true;
        dragScale.value = withSpring(1.1);
        savedCenterX.value = centerX.value;
        savedCenterY.value = centerY.value;
      })
      .onUpdate((event) => {
        centerX.value = savedCenterX.value + event.translationX;
        centerY.value = savedCenterY.value + event.translationY;
        translateX.value = centerX.value - item.width / 2;
        translateY.value = centerY.value - item.height / 2;
      })
      .onEnd(() => {
        isGesturing.value = false;
        dragScale.value = withSpring(1);

        // Constrain bounds considering rotation and scale
        const theta = (rotate.value * Math.PI) / 180;
        const cos = Math.abs(Math.cos(theta));
        const sin = Math.abs(Math.sin(theta));
        const effectiveW = item.width * scale.value;
        const effectiveH = item.height * scale.value;
        const boundW = effectiveW * cos + effectiveH * sin;
        const boundH = effectiveW * sin + effectiveH * cos;
        const minCX = boundW / 2;
        const maxCX = CANVAS_WIDTH - boundW / 2;
        const minCY = boundH / 2;
        const maxCY = CANVAS_HEIGHT - boundH / 2;

        const finalCX = Math.max(minCX, Math.min(centerX.value, maxCX));
        const finalCY = Math.max(minCY, Math.min(centerY.value, maxCY));

        centerX.value = withSpring(finalCX);
        centerY.value = withSpring(finalCY);
        translateX.value = withSpring(finalCX - item.width / 2);
        translateY.value = withSpring(finalCY - item.height / 2);

        savedCenterX.value = finalCX;
        savedCenterY.value = finalCY;

        runOnJS(onItemUpdate)(item.id, {
          centerX: finalCX,
          centerY: finalCY,
        });
      });

    const handlePan = Gesture.Pan()
      .onStart((event) => {
        isGesturing.value = true;
        const absCenterX = canvasPositionX.value + centerX.value;
        const absCenterY = canvasPositionY.value + centerY.value;
        const vecX = event.absoluteX - absCenterX;
        const vecY = event.absoluteY - absCenterY;
        savedDistance.value = Math.sqrt(vecX ** 2 + vecY ** 2);
        savedAngle.value = Math.atan2(vecY, vecX);
        savedScale.value = scale.value;
        savedRotate.value = rotate.value;
      })
      .onUpdate((event) => {
        const absCenterX = canvasPositionX.value + centerX.value;
        const absCenterY = canvasPositionY.value + centerY.value;
        const vecX = event.absoluteX - absCenterX;
        const vecY = event.absoluteY - absCenterY;
        const currentDistance = Math.sqrt(vecX ** 2 + vecY ** 2);
        const currentAngle = Math.atan2(vecY, vecX);

        scale.value =
          savedScale.value * (currentDistance / savedDistance.value);

        const deltaAngle = currentAngle - savedAngle.value;
        rotate.value = savedRotate.value + (deltaAngle * 180) / Math.PI;
      })
      .onEnd(() => {
        isGesturing.value = false;

        // Clamp scale
        if (scale.value < 0.5) scale.value = 0.5;
        if (scale.value > 3) scale.value = 3;

        // Constrain bounds (same as pan)
        const theta = (rotate.value * Math.PI) / 180;
        const cos = Math.abs(Math.cos(theta));
        const sin = Math.abs(Math.sin(theta));
        const effectiveW = item.width * scale.value;
        const effectiveH = item.height * scale.value;
        const boundW = effectiveW * cos + effectiveH * sin;
        const boundH = effectiveW * sin + effectiveH * cos;
        const minCX = boundW / 2;
        const maxCX = CANVAS_WIDTH - boundW / 2;
        const minCY = boundH / 2;
        const maxCY = CANVAS_HEIGHT - boundH / 2;

        const finalCX = Math.max(minCX, Math.min(centerX.value, maxCX));
        const finalCY = Math.max(minCY, Math.min(centerY.value, maxCY));

        centerX.value = withSpring(finalCX);
        centerY.value = withSpring(finalCY);
        translateX.value = withSpring(finalCX - item.width / 2);
        translateY.value = withSpring(finalCY - item.height / 2);

        savedCenterX.value = finalCX;
        savedCenterY.value = finalCY;

        runOnJS(onItemUpdate)(item.id, {
          centerX: finalCX,
          centerY: finalCY,
          scale: scale.value,
          rotate: rotate.value,
        });
      });

    const tapGesture = Gesture.Tap().onStart(() => {
      runOnJS(onToggleSelect)(item.id);
      runOnJS(onBringToFront)(item.id);
    });

    const composedGesture = Gesture.Simultaneous(panGesture, tapGesture);

    const animatedStyle = useAnimatedStyle(() => {
      const halfWidth = item.width / 2;
      const halfHeight = item.height / 2;
      return {
        transform: [
          { translateX: translateX.value + halfWidth },
          { translateY: translateY.value + halfHeight },
          { scale: scale.value * dragScale.value },
          { rotate: rotate.value + "deg" },
          { translateX: -halfWidth },
          { translateY: -halfHeight },
        ],
      };
    });

    const selectedStyle = item.selected
      ? {
          borderWidth: 2,
          borderStyle: "dashed" as const,
          borderColor: Colors.primary,
        }
      : { borderWidth: 0 };

    return (
      <GestureDetector gesture={composedGesture}>
        <Animated.View
          style={[
            styles.clothingItem,
            animatedStyle,
            selectedStyle,
            { zIndex: item.zIndex },
          ]}>
          <RNImage
            source={{ uri: item.url }}
            style={{
              width: item.width,
              height: item.height,
              resizeMode: "contain",
            }}
            onError={(error) => handleErrorResponse(error)}
          />
          {item.selected && (
            <GestureDetector gesture={handlePan}>
              <View style={styles.handle}>
                <Ionicons name="refresh" size={18} color={Colors.white} />
              </View>
            </GestureDetector>
          )}
        </Animated.View>
      </GestureDetector>
    );
  };

  const updateClothingItem = (id: string, updates: any) => {
    setClothingPositions((prev: any) =>
      prev.map((item: any) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const toggleSelect = (id: string) => {
    setClothingPositions((prev: any) =>
      prev.map((item: any) =>
        item.id === id
          ? { ...item, selected: !item.selected }
          : { ...item, selected: false }
      )
    );
  };

  const bringToFront = (id: string) => {
    setClothingPositions((prev: any) => {
      const maxZIndex = Math.max(...prev.map((item: any) => item.zIndex));
      return prev.map((item: any) =>
        item.id === id ? { ...item, zIndex: maxZIndex + 1 } : item
      );
    });
  };

  const saveOutfitAsImage = async () => {
    try {
      if (!canvasRef.current) return;

      // Capture the canvas as image
      const uri = await captureRef(canvasRef.current, {
        format: "png",
        quality: 0.8,
        result: "tmpfile",
      });

      // Call the onUpdate callback with the image URI
      onUpdate(uri, selectedClothingItems);

      // Close the modal
      onClose();
    } catch (error) {
      handleErrorResponse(error);
    }
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.overlay}>
            <TouchableWithoutFeedback onPress={() => {}}>
              <View style={styles.modalContainer}>
                {/* Header */}
                <View style={styles.modalHeader}>
                  <View style={styles.headerHandle} />
                  <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>Create Your Outfit</Text>
                    <Text style={styles.headerSubtitle}>
                      Drag and arrange your clothing items
                    </Text>
                  </View>
                </View>

                {/* Canvas Container - This will be captured */}
                <View style={styles.canvasContainer} ref={canvasRef}>
                  <View style={styles.canvas}>
                    {/* Render clothing items as draggable views */}
                    {clothingPositions.map((item: any) => (
                      <DraggableClothingItem
                        key={item.id}
                        item={item}
                        onItemUpdate={updateClothingItem}
                        onToggleSelect={toggleSelect}
                        onBringToFront={bringToFront}
                      />
                    ))}
                  </View>
                </View>

                {/* Footer Actions */}
                <View style={styles.modalFooter}>
                  <TouchableOpacity
                    style={styles.resetButton}
                    onPress={initializingClothingPositions}>
                    <Text style={styles.resetButtonText}>Reset Positions</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.saveButton}
                    onPress={saveOutfitAsImage}>
                    <Text style={styles.saveButtonText}>Save Outfit</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </GestureHandlerRootView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    minHeight: "85%",
    boxShadow: `0px 4px 250px 0px ${Colors.transparency.black}`,
  },
  modalHeader: {
    position: "relative",
    alignItems: "center",
    paddingTop: 8,
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray,
  },
  headerHandle: {
    paddingBottom: 16,
  },
  headerContent: {
    alignItems: "center",
  },
  headerTitle: {
    fontFamily: Fonts.PoppinsBold,
    fontSize: 20,
    color: Colors.primary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontFamily: Fonts.PoppinsRegular,
    fontSize: 14,
    color: Colors.neutralGray,
    textAlign: "center",
  },
  canvasContainer: {
    width: CANVAS_WIDTH,
    height: CANVAS_HEIGHT,
    borderRadius: 12,
    backgroundColor: Colors.white,
    position: "relative",
    alignSelf: "center",
    overflow: "hidden",
    marginVertical: 20,
  },
  canvas: {
    flex: 1,
    position: "relative",
  },
  clothingItem: {
    position: "absolute",
  },
  handle: {
    position: "absolute",
    left: 110,
    top: 110,
    width: 20,
    height: 20,
    paddingLeft: 1,
    borderRadius: 10,
    backgroundColor: Colors.dark,
  },
  modalFooter: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 12,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    boxShadow: `0 -4px 12px ${Colors.blackShadow}`,
  },
  resetButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    alignItems: "center",
    backgroundColor: Colors.white,
  },
  resetButtonText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
    color: Colors.neutralGray,
  },
  saveButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 32,
    backgroundColor: Colors.dark,
    alignItems: "center",
    boxShadow: `0 -4px 12px ${Colors.blackShadow}`,
  },
  saveButtonText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
    color: Colors.white,
  },
});

export default memo(OutfitCanvaComponent);
