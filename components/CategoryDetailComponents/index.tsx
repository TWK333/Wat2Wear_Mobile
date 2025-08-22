import React from "react";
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
import { navigation } from "../../util/navigation";

interface CategoryDetailModalProps {
  visible: boolean;
  onClose: () => void;
  id: string[];
  categoryTitle: string;
  images: string[];
}

const CategoryDetailModal: React.FC<CategoryDetailModalProps> = ({
  visible,
  onClose,
  id,
  categoryTitle,
  images,
}) => {
  const renderImageGrid = () => {
    const itemsPerRow = 3;
    const rows = [];
    const idRows: any = [];

    for (let i = 0; i < images.length; i += itemsPerRow) {
      const row = images.slice(i, i + itemsPerRow);
      const idRow = id.slice(i, i + itemsPerRow);
      rows.push(row);
      idRows.push(idRow);
    }

    return rows.map((row, rowIndex) => (
      <View key={rowIndex} style={styles.imageRow}>
        {row.map((image, imageIndex) => (
          <TouchableOpacity
            key={imageIndex}
            onPress={() => {
              onClose();
              navigation.push.wardrobeDetails(idRows[rowIndex][imageIndex]);
            }}
            style={styles.imageWrapper}>
            <Image source={{ uri: image }} style={styles.categoryImage} />
          </TouchableOpacity>
        ))}
      </View>
    ));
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
              {/* Header with Title and Close Button */}
              <View style={styles.titleContainer}>
                <Text style={styles.title}>Total Items of {categoryTitle}</Text>
                <Text style={styles.itemCount}>{images.length}</Text>
              </View>

              {/* Image Grid */}
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.gridContainer}>
                {renderImageGrid()}
              </ScrollView>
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
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    minHeight: "60%",
    boxShadow: `8px 4px 8px ${Colors.black}`,
    paddingHorizontal: 16,
    paddingTop: 32,
  },
  titleContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 16,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary,
  },
  itemCount: {
    fontSize: 16,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary,
  },
  gridContainer: {
    paddingBottom: 20,
    alignSelf: "center",
  },
  imageRow: {
    flexDirection: "row",
    marginBottom: 16,
    gap: 16,
  },
  imageWrapper: {
    width: 95,
    height: 95,
    borderRadius: 16,
    backgroundColor: Colors.white,
    padding: 4,
  },
  categoryImage: {
    width: "100%",
    height: "100%",
  },
});

export default CategoryDetailModal;
