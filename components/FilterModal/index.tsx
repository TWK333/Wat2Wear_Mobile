import React, { memo, useState } from "react";
import {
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
import IconCancel from "../../assets/icons/IconCancel";
import getHexFromColorName from "../../util/getHexFromColorName";

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  onFilters: (filters: {
    selectedColors: string;
    selectedCategorizeOption: boolean;
  }) => void;
  colorType: string[];
  selectedCategorizeOption: boolean;
  selectedColors: string;
}

const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  onClose,
  onFilters,
  colorType,
  selectedCategorizeOption,
  selectedColors,
}) => {
  // State
  const [temporarySelectedColors, setTemporarySelectedColors] =
    useState<string>(selectedColors);
  const [
    temporarySelectedCategorizeOption,
    setTemporarySelectedCategorizeOption,
  ] = useState<boolean>(selectedCategorizeOption);

  const renderCategorizeOption = () => {
    return (
      <>
        <TouchableOpacity
          style={[
            styles.viewModeOption,
            !temporarySelectedCategorizeOption && styles.selectedViewMode,
          ]}
          onPress={() => setTemporarySelectedCategorizeOption(false)}>
          <Text
            style={[
              styles.viewModeText,
              !temporarySelectedCategorizeOption && styles.selectedViewModeText,
            ]}>
            Categorized
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.viewModeOption,
            temporarySelectedCategorizeOption && styles.selectedViewMode,
          ]}
          onPress={() => setTemporarySelectedCategorizeOption(true)}>
          <Text
            style={[
              styles.viewModeText,
              temporarySelectedCategorizeOption && styles.selectedViewModeText,
            ]}>
            Grid View
          </Text>
        </TouchableOpacity>
      </>
    );
  };

  const renderColorOption = () => {
    return colorType.map((color) => {
      const isSelected = color === temporarySelectedColors;
      const rgb = getHexFromColorName(color);

      return (
        <TouchableOpacity
          key={color}
          style={[styles.colorOption, isSelected && styles.selectedColorOption]}
          onPress={() => setTemporarySelectedColors(color)}>
          <View
            style={[
              styles.colorCircle,
              { backgroundColor: rgb ?? Colors.background },
            ]}
          />
          <Text
            style={[styles.colorText, isSelected && styles.selectedColorText]}>
            {color.toUpperCase()}
          </Text>
        </TouchableOpacity>
      );
    });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalContent}>
              {/* Header */}
              <View style={styles.header}>
                <Text style={styles.title}>Filter Options</Text>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                  <IconCancel />
                </TouchableOpacity>
              </View>

              {/* Filter Content */}
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.contentContainer}>
                {/* View Mode Section */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Display Mode</Text>
                  <View style={styles.viewModeContainer}>
                    {renderCategorizeOption()}
                  </View>
                </View>

                {/* Color Filter Section */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Colors</Text>
                  <Text style={styles.sectionSubtitle}>
                    Select colors for filtering
                  </Text>
                  <View style={styles.colorsContainer}>
                    {renderColorOption()}
                  </View>
                </View>
              </ScrollView>

              {/* Footer Buttons */}
              <View style={styles.footer}>
                <TouchableOpacity
                  style={styles.clearButton}
                  onPress={() => {
                    setTemporarySelectedColors("");
                    setTemporarySelectedCategorizeOption(false);
                    onFilters({
                      selectedColors: "",
                      selectedCategorizeOption: false,
                    });
                  }}>
                  <Text style={styles.clearButtonText}>Clear All</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.applyButton}
                  onPress={() => {
                    onFilters({
                      selectedColors: temporarySelectedColors,
                      selectedCategorizeOption:
                        temporarySelectedCategorizeOption,
                    });
                  }}>
                  <Text style={styles.applyButtonText}>Apply Filters</Text>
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
    backgroundColor: Colors.transparency.black,
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: "60%",
    boxShadow: `0px -4px 8px ${Colors.blackShadow}`,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.seperatorLine,
  },
  title: {
    fontSize: 18,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.dark,
  },
  closeButton: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.dark,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.neutralGray,
    marginBottom: 16,
  },
  viewModeContainer: {
    flexDirection: "row",
    gap: 12,
  },
  viewModeOption: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    backgroundColor: Colors.white,
    alignItems: "center",
    boxShadow: `0px 2px 4px ${Colors.blackShadow}`,
  },
  selectedViewMode: {
    backgroundColor: Colors.secondary,
    borderColor: Colors.primary,
  },
  viewModeText: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.neutralGray,
  },
  selectedViewModeText: {
    color: Colors.white,
  },
  colorsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  colorOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    backgroundColor: Colors.white,
    gap: 8,
    boxShadow: `0px 2px 4px ${Colors.blackShadow}`,
  },
  selectedColorOption: {
    backgroundColor: Colors.transparency.lightBlue,
    borderColor: Colors.secondary,
  },
  colorCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 0.8,
    borderColor: Colors.third,
  },
  colorText: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.neutralGray,
  },
  selectedColorText: {
    color: Colors.secondary,
  },
  footer: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    boxShadow: `0px -4px 8px ${Colors.blackShadow}`,
  },
  clearButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 32,
    borderColor: Colors.lightGray,
    backgroundColor: Colors.white,
    alignItems: "center",
  },
  clearButtonText: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.neutralGray,
  },
  applyButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 32,
    backgroundColor: Colors.dark,
    alignItems: "center",
  },
  applyButtonText: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.white,
  },
});

export default memo(FilterModal);
