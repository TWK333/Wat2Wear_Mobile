import { Ionicons } from "@expo/vector-icons";
import React, { memo, useEffect, useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import IconCancel from "../../assets/icons/IconCancel";
import Colors from "../../constants/Colors";
import { WardrobeCategoryType } from "../../constants/Enums";
import Fonts from "../../constants/Fonts";
import { CategorySelectionType } from "../../types/OutfitType";
import ToggleSwitch from "../ToggleSwitchComponents";

interface CategoryEnableModalProps {
  visible: boolean;
  onClose: () => void;
  onUpdate: (category: WardrobeCategoryType) => void;
  initialValues: CategorySelectionType;
}

const CategoryEnableModal: React.FC<CategoryEnableModalProps> = ({
  visible,
  onClose,
  onUpdate,
  initialValues,
}) => {
  const [tempEnableSelection, setTempEnableSelection] =
    useState<CategorySelectionType>(initialValues);

  useEffect(() => {
    setTempEnableSelection(initialValues);
  }, [initialValues]);

  const handleToggle = (category: WardrobeCategoryType) => {
    setTempEnableSelection((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const handleApply = () => {
    // Apply all changes at once
    Object.entries(tempEnableSelection).forEach(([key, value]) => {
      const category = key as WardrobeCategoryType;
      if (value !== initialValues[category]) {
        onUpdate(category);
      }
    });
    onClose();
  };

  const handleReset = () => {
    const defaultSelection: CategorySelectionType = {
      [WardrobeCategoryType.TOP]: initialValues[WardrobeCategoryType.TOP],
      [WardrobeCategoryType.BOTTOM]: initialValues[WardrobeCategoryType.BOTTOM],
      [WardrobeCategoryType.SHOE]: initialValues[WardrobeCategoryType.SHOE],
      [WardrobeCategoryType.OUTERWEAR]:
        initialValues[WardrobeCategoryType.OUTERWEAR],
      [WardrobeCategoryType.DRESS]: initialValues[WardrobeCategoryType.DRESS],
      [WardrobeCategoryType.BAG]: initialValues[WardrobeCategoryType.BAG],
      [WardrobeCategoryType.ACCESSORY]:
        initialValues[WardrobeCategoryType.ACCESSORY],
      [WardrobeCategoryType.OTHERS]: initialValues[WardrobeCategoryType.OTHERS],
    };
    setTempEnableSelection(defaultSelection);
  };

  const getCategoryInfo = (category: string) => {
    const categoryData: Record<
      string,
      { label: string; icon: string; description: string }
    > = {
      [WardrobeCategoryType.TOP]: {
        label: "Tops",
        icon: "shirt-outline",
        description: "T-shirts, blouses, sweaters",
      },
      [WardrobeCategoryType.BOTTOM]: {
        label: "Bottoms",
        icon: "bag-outline",
        description: "Pants, jeans, shorts, skirts",
      },
      [WardrobeCategoryType.OUTERWEAR]: {
        label: "Outerwear",
        icon: "shirt-outline",
        description: "Jackets, coats, blazers",
      },
      [WardrobeCategoryType.DRESS]: {
        label: "Dresses",
        icon: "woman-outline",
        description: "Casual and formal dresses",
      },
      [WardrobeCategoryType.SHOE]: {
        label: "Shoes",
        icon: "footsteps-outline",
        description: "Sneakers, heels, boots",
      },
      [WardrobeCategoryType.BAG]: {
        label: "Bags",
        icon: "bag-handle-outline",
        description: "Handbags, backpacks, clutches",
      },
      [WardrobeCategoryType.ACCESSORY]: {
        label: "Accessories",
        icon: "diamond-outline",
        description: "Jewelry, watches, scarves",
      },
      [WardrobeCategoryType.OTHERS]: {
        label: "Others",
        icon: "ellipsis-horizontal-outline",
        description: "Miscellaneous items",
      },
    };
    return (
      categoryData[category] || {
        label: category,
        icon: "help-outline",
        description: "",
      }
    );
  };

  const getEnabledCount = () => {
    return Object.values(tempEnableSelection).filter(Boolean).length;
  };

  // Helper functions for conditional styling
  const getCategoryItemStyle = (isEnabled: boolean) => [
    styles.categoryItem,
    isEnabled && styles.categoryItemEnabled,
  ];

  const getCategoryIconStyle = (isEnabled: boolean) => [
    styles.categoryIconContainer,
    isEnabled && styles.categoryIconEnabled,
  ];

  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalContainer}>
              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <View style={styles.headerHandle} />
                <View style={styles.headerContent}>
                  <Text style={styles.headerTitle}>Manage Categories</Text>
                  <Text style={styles.headerSubtitle}>
                    {getEnabledCount()} of{" "}
                    {Object.keys(tempEnableSelection).length} categories enabled
                  </Text>
                </View>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                  <IconCancel />
                </TouchableOpacity>
              </View>

              {/* Categories List */}
              <ScrollView
                style={styles.categoriesContainer}
                showsVerticalScrollIndicator={false}>
                {Object.entries(tempEnableSelection).map(([key, value]) => {
                  const category = key as WardrobeCategoryType;
                  const categoryInfo = getCategoryInfo(category);

                  return (
                    <TouchableOpacity
                      key={category}
                      style={getCategoryItemStyle(value)}
                      onPress={() => handleToggle(category)}
                      activeOpacity={0.7}>
                      <View style={styles.categoryLeft}>
                        <View style={getCategoryIconStyle(value)}>
                          <Ionicons
                            name={categoryInfo.icon as any}
                            size={20}
                            color={value ? Colors.white : Colors.primary}
                          />
                        </View>
                        <View style={styles.categoryInfo}>
                          <View style={styles.categoryLabelRow}>
                            <Text style={styles.categoryLabel}>
                              {categoryInfo.label}
                            </Text>
                          </View>
                          <Text style={styles.categoryDescription}>
                            {categoryInfo.description}
                          </Text>
                        </View>
                      </View>
                      <ToggleSwitch
                        value={value}
                        onToggle={() => handleToggle(category)}
                      />
                    </TouchableOpacity>
                  );
                })}

                {/* Quick Actions */}
                <View style={styles.quickActions}>
                  <TouchableOpacity
                    style={styles.quickActionButton}
                    onPress={handleReset}>
                    <Ionicons
                      name="refresh-outline"
                      size={16}
                      color={Colors.primary}
                    />
                    <Text style={styles.quickActionText}>Reset to Default</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.spacer}></View>
              </ScrollView>

              {/* Footer Actions */}
              <View style={styles.modalFooter}>
                <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.applyButton}
                  onPress={handleApply}>
                  <Text style={styles.applyButtonText}>Apply Changes</Text>
                </TouchableOpacity>
              </View>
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
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    minHeight: "85%",
    shadowColor: Colors.blackShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 12,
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
  closeButton: {
    position: "absolute",
    right: 20,
    top: 20,
    padding: 8,
    borderRadius: 20,
  },
  categoriesContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  categoryItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: Colors.background,
    borderWidth: 2,
    borderColor: "transparent",
  },
  categoryItemEnabled: {
    backgroundColor: Colors.transparency.lightBlue,
    borderColor: Colors.primary,
  },
  categoryLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  categoryIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.lightGray,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  categoryIconEnabled: {
    backgroundColor: Colors.primary,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  categoryLabel: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
    color: Colors.primary,
    marginRight: 8,
  },
  categoryDescription: {
    fontFamily: Fonts.PoppinsRegular,
    fontSize: 12,
    color: Colors.neutralGray,
    lineHeight: 16,
  },
  quickActions: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.lightGray,
  },
  quickActionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  quickActionText: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 14,
    color: Colors.primary,
    marginLeft: 8,
  },
  modalFooter: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 12,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    shadowColor: Colors.blackShadow,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 12,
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
  applyButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 32,
    backgroundColor: Colors.dark,
    alignItems: "center",
    shadowColor: Colors.blackShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 12,
  },
  applyButtonText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
    color: Colors.white,
  },
  spacer: {
    height: 20,
  },
});

export default memo(CategoryEnableModal);
