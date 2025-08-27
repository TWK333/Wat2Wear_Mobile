import React, { useState } from "react";
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";
import { OutfitType } from "../../types/OutfitType";
import { Ionicons } from "@expo/vector-icons";
import EmptyComponents from "../EmptyComponents";
import { EmptyComponentType } from "../../constants/Enums";

interface OutfitSelectionModalProps {
  visible: boolean;
  onClose: () => void;
  outfits: OutfitType[];
  onSchedule: (selectedOutfit: OutfitType) => void;
}

const OutfitSelectionModal: React.FC<OutfitSelectionModalProps> = ({
  visible,
  onClose,
  outfits,
  onSchedule,
}) => {
  const [selectedOutfit, setSelectedOutfit] = useState<OutfitType | null>(null);

  const handleOutfitSelect = (outfit: OutfitType) => {
    setSelectedOutfit(outfit);
  };

  const handleSchedule = () => {
    if (selectedOutfit) {
      onSchedule(selectedOutfit);
      setSelectedOutfit(null);
      onClose();
    }
  };

  const handleModalClose = () => {
    setSelectedOutfit(null);
    onClose();
  };

  const renderOutfitGrid = () => {
    return (
      <View style={styles.outfitListWrapper}>
        {outfits.map((outfit, index) => (
          <TouchableOpacity
            key={outfit.id}
            onPress={() => handleOutfitSelect(outfit)}
            style={[
              styles.outfitWrapper,
              selectedOutfit?.id === outfit.id && styles.selectedOutfitWrapper,
            ]}>
            <Image
              source={{ uri: outfit.imageUrl }}
              style={styles.outfitImage}
            />

            {/* Selection indicator */}
            {selectedOutfit?.id === outfit.id && (
              <View style={styles.selectionIndicator}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={Colors.success}
                />
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleModalClose}>
      <TouchableWithoutFeedback onPress={handleModalClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalContent}>
              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <View style={styles.headerHandle} />
                <View style={styles.headerContent}>
                  <Text style={styles.headerTitle}>Select Outfit</Text>
                  <Text style={styles.headerSubtitle}>
                    Choose an outfit to schedule
                  </Text>
                </View>
              </View>

              {/* Outfits Grid */}
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.gridContainer}>
                {outfits.length > 0 ? (
                  renderOutfitGrid()
                ) : (
                  <EmptyComponents type={EmptyComponentType.OUTFIT} />
                )}
              </ScrollView>

              {/* Footer Actions */}
              {outfits.length > 0 && (
                <View style={styles.modalFooter}>
                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={handleModalClose}>
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.scheduleButton,
                      !selectedOutfit && styles.scheduleButtonDisabled,
                    ]}
                    onPress={handleSchedule}
                    disabled={!selectedOutfit}>
                    <Text
                      style={[
                        styles.scheduleButtonText,
                        !selectedOutfit && styles.scheduleButtonTextDisabled,
                      ]}>
                      Schedule
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.transparency.black,
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    minHeight: "60%",
    maxHeight: "85%",
    boxShadow: `0 -4px 12px ${Colors.blackShadow}`,
  },
  modalHeader: {
    alignItems: "center",
    paddingTop: 8,
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray,
  },
  headerHandle: {
    marginBottom: 16,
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
  gridContainer: {
    paddingVertical: 20,
    alignSelf: "center",
  },
  outfitListWrapper: {
    gap: 16,
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  outfitWrapper: {
    width: 95,
    height: 95,
    borderRadius: 16,
    backgroundColor: Colors.white,
    padding: 4,
    position: "relative",
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedOutfitWrapper: {
    borderColor: Colors.success,
    borderWidth: 3,
  },
  outfitImage: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
    resizeMode: "cover",
  },
  selectionIndicator: {
    position: "absolute",
    top: 4,
    right: 4,
  },
  checkMark: {
    color: Colors.white,
    fontSize: 12,
    fontFamily: Fonts.PoppinsBold,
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
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    alignItems: "center",
    backgroundColor: Colors.white,
  },
  cancelButtonText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
    color: Colors.neutralGray,
  },
  scheduleButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 32,
    backgroundColor: Colors.dark,
    alignItems: "center",
    boxShadow: `0 2px 4px ${Colors.blackShadow}`,
  },
  scheduleButtonDisabled: {
    backgroundColor: Colors.lightGray,
  },
  scheduleButtonText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
    color: Colors.white,
  },
  scheduleButtonTextDisabled: {
    color: Colors.neutralGray,
  },
});

export default OutfitSelectionModal;
