import React, { useEffect, useRef, useState } from "react";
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
import { MixAndMatchType } from "../../types/OutfitType";
import { useToast } from "../../providers/ToastProvider";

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
  const canvasRef = useRef(null);
  const [clothingPositions, setClothingPositions] = useState<any>([]);
  // Provider
  const { handleErrorResponse } = useToast();

  useEffect(() => {
    initializingClothingPositions();
  }, [selectedClothingItems]);

  const initializingClothingPositions = () => {
    const positions = Object.entries(selectedClothingItems)
      .filter(([key, item]) => item && item.imageUrl) // Filter out null/undefined items
      .map(([key, item], index) => {
        // Random offsets within a "short distance" range (e.g. -20 to +20 px)
        const offsetX = Math.floor(Math.random() * 40 - 20);
        const offsetY = Math.floor(Math.random() * 40 - 20);

        return {
          id: item.id,
          url: item.imageUrl,
          x: 100 + offsetX, // base position with random shift
          y: 100 + offsetY,
          width: 120,
          height: 120,
          zIndex: index,
        };
      });

    setClothingPositions(positions);
  };

  // Create draggable clothing items using regular Views instead of Canvas
  const DraggableClothingItem = ({ item, onPositionChange }: any) => {
    const translateX = useSharedValue(item.x);
    const translateY = useSharedValue(item.y);
    const scale = useSharedValue(1);
    const savedX = useSharedValue(item.x);
    const savedY = useSharedValue(item.y);

    // Update saved values when item position changes from outside
    useEffect(() => {
      savedX.value = item.x;
      savedY.value = item.y;
      translateX.value = withSpring(item.x);
      translateY.value = withSpring(item.y);
    }, [item.x, item.y]);

    const panGesture = Gesture.Pan()
      .onStart(() => {
        scale.value = withSpring(1.1); // Scale up when dragging starts
      })
      .onUpdate((event) => {
        translateX.value = savedX.value + event.translationX;
        translateY.value = savedY.value + event.translationY;
      })
      .onEnd(() => {
        scale.value = withSpring(1); // Scale back to normal

        // Constrain to canvas bounds
        const maxX = CANVAS_WIDTH - item.width;
        const maxY = CANVAS_HEIGHT - item.height;

        const finalX = Math.max(0, Math.min(maxX, translateX.value));
        const finalY = Math.max(0, Math.min(maxY, translateY.value));

        translateX.value = withSpring(finalX);
        translateY.value = withSpring(finalY);

        savedX.value = finalX;
        savedY.value = finalY;

        // Update position in state
        runOnJS(onPositionChange)(item.id, finalX, finalY);
      });

    const animatedStyle = useAnimatedStyle(() => {
      return {
        transform: [
          { translateX: translateX.value },
          { translateY: translateY.value },
          { scale: scale.value },
        ],
      };
    });

    return (
      <GestureDetector gesture={panGesture}>
        <Animated.View
          style={[styles.clothingItem, animatedStyle, { zIndex: item.zIndex }]}>
          <RNImage
            source={{ uri: item.url }}
            style={{
              width: item.width,
              height: item.height,
              resizeMode: "contain",
            }}
            onError={(error) => handleErrorResponse(error)}
          />
        </Animated.View>
      </GestureDetector>
    );
  };

  const updateClothingPosition = (id: string, x: number, y: number) => {
    setClothingPositions((prev: any) =>
      prev.map((item: any) => (item.id === id ? { ...item, x, y } : item))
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
                        onPositionChange={updateClothingPosition}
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
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    minHeight: "85%",
    boxShadow: `0 -4px 12px ${Colors.blackShadow}`,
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

export default OutfitCanvaComponent;
