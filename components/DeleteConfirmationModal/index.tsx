import React, { memo } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import IconCancel from "../../assets/icons/IconCancel";
import IconDelete from "../../assets/icons/IconDelete";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";

interface DeleteConfirmationModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirmDelete: () => void;
  itemType: "clothing item" | "outfit";
  itemName?: string;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  visible,
  onClose,
  onConfirmDelete,
  itemType,
  itemName,
}) => {
  const handleClose = () => {
    onClose();
  };

  const handleConfirmDelete = () => {
    onConfirmDelete();
    onClose();
  };

  const renderContent = () => (
    <>
      {/* Icon */}
      <View style={styles.iconContainer}>
        <View style={styles.iconWrapper}>
          <IconDelete width={24} height={28} />
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Delete {itemType}?</Text>
        <Text style={styles.subtitle}>
          {itemName ? (
            <>
              Are you sure you want to delete &quot;{itemName}&quot;? This
              action cannot be undone.
            </>
          ) : (
            <>
              Are you sure you want to delete this {itemType}? This action
              cannot be undone.
            </>
          )}
        </Text>
      </View>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.cancelButton} onPress={handleClose}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleConfirmDelete}>
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}>
      <TouchableWithoutFeedback onPress={handleClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalContent}>
              {/* Header */}
              <View style={styles.header}>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={handleClose}>
                  <IconCancel />
                </TouchableOpacity>
              </View>

              {renderContent()}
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
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 40,
    boxShadow: `0px 4px 250px 0px ${Colors.transparency.black}`,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  closeButton: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  iconContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  iconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.transparency.lightBlue,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: Colors.warning,
  },

  content: {
    paddingHorizontal: 24,
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 20,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.dark,
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.neutralGray,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 8,
  },
  footer: {
    flexDirection: "row",
    paddingHorizontal: 24,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    alignItems: "center",
    backgroundColor: Colors.white,
    boxShadow: `0px 2px 4px ${Colors.blackShadow}`,
  },
  cancelButtonText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
    color: Colors.neutralGray,
  },
  deleteButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 32,
    backgroundColor: Colors.warning,
    alignItems: "center",
    boxShadow: `0 4px 12px rgba(255, 26, 81, 0.3)`,
  },
  deleteButtonText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
    color: Colors.white,
  },
});

export default memo(DeleteConfirmationModal);
