import * as ImagePicker from "expo-image-picker";
import React, { useEffect } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";
import IconCancel from "../../assets/icons/IconCancel";
import handleErrorResponse from "../../util/handleErrorResponse";
import IconCamera from "../../assets/icons/IconCamera";
import IconImages from "../../assets/icons/IconImages";

interface ImagePickerModalProps {
  visible: boolean;
  onClose: () => void;
  onImageSelected: (imageUri: any) => void;
  allowsMultipleSelection?: boolean;
}

const ImagePickerModal: React.FC<ImagePickerModalProps> = ({
  visible,
  onClose,
  onImageSelected,
  allowsMultipleSelection,
}) => {
  useEffect(() => {
    // Request permissions when modal opens
    if (visible) {
      requestPermissions();
    }
  }, [visible]);

  const requestPermissions = async () => {
    // Request camera permission
    const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();

    // Request media library permission
    const mediaLibraryPermission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!cameraPermission.granted || !mediaLibraryPermission.granted) {
      console.log("Camera or media library permission not granted");
    }
  };

  const takePhoto = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        onImageSelected(result.assets[0].uri);
        onClose();
      }
    } catch (error) {
      handleErrorResponse(error);
    }
  };

  const pickFromLibrary = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: allowsMultipleSelection ? false : true, // Multiple selection does not allow editing
        aspect: [1, 1],
        quality: 0.8,
        allowsMultipleSelection: allowsMultipleSelection, // Allow multiple selection for wardrobe
        selectionLimit: allowsMultipleSelection ? 7 : 1, // Limit to 7 for multiple selection
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        if (allowsMultipleSelection) {
          const imageUris = result.assets.map((asset) => asset.uri);
          // Use a different callback for multiple images
          onImageSelected(imageUris);
        } else {
          // Use the original callback for single image
          onImageSelected(result.assets[0].uri);
        }
        onClose();
      }
    } catch (error) {
      handleErrorResponse(error);
    }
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
                <Text style={styles.title}>Upload new clothes</Text>
                <TouchableOpacity onPress={onClose} style={styles.iconCancel}>
                  <IconCancel />
                </TouchableOpacity>
              </View>

              {/* Options */}
              <View style={styles.optionsContainer}>
                {/* Take Photo Option */}
                <TouchableOpacity
                  onPress={takePhoto}
                  style={{
                    height: 135,
                    minWidth: 155,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    backgroundColor: Colors.white,
                    borderRadius: 32,
                    boxShadow: `2px 3px 4px ${Colors.transparency.primary}`,
                  }}>
                  <View
                    style={{
                      width: 44,
                      padding: 10,
                      backgroundColor: Colors.dark,
                      borderRadius: 16,
                    }}>
                    <IconCamera />
                  </View>
                  <Text style={styles.optionText}>Take Photo</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={pickFromLibrary}
                  style={{
                    height: 135,
                    minWidth: 155,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    backgroundColor: Colors.white,
                    borderRadius: 32,
                    boxShadow: `2px 3px 4px ${Colors.transparency.primary}`,
                  }}>
                  <View
                    style={{
                      width: 44,
                      padding: 11,
                      backgroundColor: Colors.dark,
                      borderRadius: 16,
                    }}>
                    <IconImages width={24} height={22} />
                  </View>
                  <Text style={styles.optionText}>Upload Photo</Text>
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
    paddingBottom: 40,
    maxHeight: "60%",
  },
  header: {
    paddingVertical: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  iconCancel: {
    position: "absolute",
    top: 21,
    right: 20,
  },
  title: {
    fontSize: 18,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.dark,
  },
  optionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  option: {
    height: 120,
    width: 155,
    backgroundColor: Colors.white,
    borderRadius: 24,
    boxShadow: `0 2px 4px ${Colors.blackShadow}`,
  },
  optionIcon: {},
  optionText: {
    marginTop: 12,
    fontSize: 16,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.secondary,
  },
});

export default ImagePickerModal;
