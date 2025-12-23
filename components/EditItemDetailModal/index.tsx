import { Picker } from "@react-native-picker/picker";
import React, { memo, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";

interface EditProfileModalProps {
  visible: boolean;
  onClose: () => void;
  initialData: any;
  onUpdate: (name: string, details: { size: string; brand: string }) => void;
}

const EditItemDetailModal: React.FC<EditProfileModalProps> = ({
  visible,
  onClose,
  initialData,
  onUpdate,
}) => {
  const [tempName, setTempName] = useState<string>(initialData.name || "");
  const [selectedSize, setSelectedSize] = useState("");
  const [tempBrand, setTempBrand] = useState<string>("");

  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}>
      <TouchableWithoutFeedback
        onPress={() => {
          Keyboard.dismiss();
          onClose();
        }}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <KeyboardAvoidingView behavior={"height"}>
              <View style={styles.modalContainer}>
                <Text style={styles.title}>Edit Item Details</Text>
                <View style={styles.nameInput}>
                  <TextInput
                    style={styles.input}
                    placeholder="Name"
                    value={tempName}
                    onChangeText={(text) => setTempName(text)}
                    placeholderTextColor={Colors.neutralGray}
                  />
                </View>

                <View style={styles.sizeBrandRow}>
                  <View style={styles.sizeContainer}>
                    <Text style={styles.sizeLabel}>Choose Size:</Text>
                    <View style={styles.pickerContainer}>
                      <Picker
                        selectedValue={selectedSize}
                        accessibilityLabel="Select Size"
                        mode="dropdown"
                        onValueChange={(itemValue) =>
                          setSelectedSize(itemValue)
                        }
                        dropdownIconColor={Colors.dark}
                        style={styles.picker}>
                        <Picker.Item
                          label="NAN"
                          value=""
                          style={styles.pickerItem}
                        />
                        <Picker.Item
                          label="XS"
                          value="XS"
                          style={styles.pickerItem}
                        />
                        <Picker.Item
                          label="S"
                          value="S"
                          style={styles.pickerItem}
                        />
                        <Picker.Item
                          label="M"
                          value="M"
                          style={styles.pickerItem}
                        />
                        <Picker.Item
                          label="L"
                          value="L"
                          style={styles.pickerItem}
                        />
                        <Picker.Item
                          label="XL"
                          value="XL"
                          style={styles.pickerItem}
                        />
                        <Picker.Item
                          label="XXL"
                          value="XXL"
                          style={styles.pickerItem}
                        />
                        <Picker.Item
                          label="3XL"
                          value="3XL"
                          style={styles.pickerItem}
                        />
                        <Picker.Item
                          label="4XL"
                          value="4XL"
                          style={styles.pickerItem}
                        />
                        <Picker.Item
                          label="5XL"
                          value="5XL"
                          style={styles.pickerItem}
                        />
                        <Picker.Item
                          label="6XL"
                          value="6XL"
                          style={styles.pickerItem}
                        />
                      </Picker>
                    </View>
                  </View>

                  <View style={styles.brandContainer}>
                    <Text style={styles.brandLabel}>Brand:</Text>
                    <TextInput
                      style={[styles.input, styles.brandInput]}
                      placeholder="Brand"
                      value={tempBrand}
                      onChangeText={(text) => setTempBrand(text)}
                      placeholderTextColor={Colors.neutralGray}
                    />
                  </View>
                </View>

                <View style={styles.buttonRow}>
                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => {
                      setTempName("");
                      setSelectedSize("");
                      setTempBrand("");
                      onClose();
                    }}>
                    <Text style={styles.cancelText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.updateButton}
                    onPress={() => {
                      onUpdate(tempName, {
                        size: selectedSize,
                        brand: tempBrand,
                      });
                    }}>
                    <Text style={styles.updateText}>Update</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </KeyboardAvoidingView>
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
  modalContainer: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    boxShadow: `0px 4px 250px 0px ${Colors.transparency.black}`,
  },
  nameInput: {
    paddingHorizontal: 20,
  },
  sizeBrandRow: {
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
  },
  sizeContainer: {
    flex: 1,
    paddingLeft: 20,
  },
  sizeLabel: {
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.neutralGray,
    paddingLeft: 4,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: Colors.light,
    borderRadius: 8,
  },
  picker: {
    height: "auto",
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.neutralGray,
  },
  brandContainer: {
    flex: 1,
    paddingRight: 20,
  },
  brandLabel: {
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.neutralGray,
    paddingLeft: 4,
  },
  brandInput: {
    height: 55,
  },
  pickerItem: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 14,
  },
  title: {
    fontSize: 20,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary,
    marginVertical: 24,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.light,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.neutralGray,
  },
  buttonRow: {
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
  cancelText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
    color: Colors.neutralGray,
  },
  updateButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 32,
    backgroundColor: Colors.dark,
    alignItems: "center",
    boxShadow: `0 -4px 12px ${Colors.blackShadow}`,
  },
  updateText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
    color: Colors.white,
  },
});

export default memo(EditItemDetailModal);
