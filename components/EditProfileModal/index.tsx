import React, { useState, useEffect, memo } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
  KeyboardAvoidingView,
} from "react-native";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";
import { EditProfileModalType } from "../../constants/Enums";
import { PasswordType } from "../../types/ProfileType";

interface EditProfileModalProps {
  visible: boolean;
  onClose: () => void;
  initialData: string | PasswordType;
  onUpdate: (
    type: EditProfileModalType,
    values: { email?: string; password?: PasswordType }
  ) => void;
  type: EditProfileModalType;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({
  visible,
  onClose,
  initialData,
  onUpdate,
  type,
}) => {
  const [tempEmail, setTempEmail] = useState<string>("");
  const [tempPassword, setTempPassword] = useState<PasswordType>({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    if (type === EditProfileModalType.PASSWORD) {
      setTempPassword(initialData as PasswordType);
    } else if (type === EditProfileModalType.EMAIL) {
      setTempEmail(initialData as string);
    }
  }, [initialData, type]);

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
                <Text style={styles.title}>
                  {type === EditProfileModalType.EMAIL
                    ? "Edit Email"
                    : "Edit Password"}
                </Text>

                {type === EditProfileModalType.EMAIL && (
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="Email"
                      keyboardType={"email-address"}
                      value={tempEmail}
                      onChangeText={(text) => setTempEmail(text)}
                      placeholderTextColor={Colors.neutralGray}
                    />
                  </View>
                )}

                {type === EditProfileModalType.PASSWORD && (
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="Old Password"
                      value={tempPassword.oldPassword}
                      onChangeText={(text) =>
                        setTempPassword({
                          ...tempPassword,
                          oldPassword: text,
                        })
                      }
                      placeholderTextColor={Colors.neutralGray}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="New Password"
                      value={tempPassword.newPassword}
                      onChangeText={(text) =>
                        setTempPassword({
                          ...tempPassword,
                          newPassword: text,
                        })
                      }
                      placeholderTextColor={Colors.neutralGray}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Confirm Password"
                      value={tempPassword.confirmPassword}
                      onChangeText={(text) =>
                        setTempPassword({
                          ...tempPassword,
                          confirmPassword: text,
                        })
                      }
                      placeholderTextColor={Colors.neutralGray}
                    />
                  </View>
                )}

                <View style={styles.buttonRow}>
                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={onClose}>
                    <Text style={styles.cancelText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.updateButton}
                    onPress={() => {
                      if (type === EditProfileModalType.EMAIL) {
                        onUpdate(type, { email: tempEmail });
                      } else if (type === EditProfileModalType.PASSWORD) {
                        onUpdate(type, { password: tempPassword });
                      } else {
                        console.log("Unknown modal type:", type);
                        return;
                      }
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
    justifyContent: "flex-end", // makes modal slide from bottom
  },
  modalContainer: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    boxShadow: `0px 4px 250px 0px ${Colors.transparency.black}`,
  },
  inputContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 20,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary,
    marginVertical: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.light,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    fontFamily: Fonts.PoppinsRegular,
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

export default memo(EditProfileModal);
