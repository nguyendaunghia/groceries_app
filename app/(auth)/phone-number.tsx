import BackButton from "@/components/back-button";
import ButtonCustom from "@/components/button-custom";
import PhoneInput from "@/components/phone-input";
import { usePhoneValidation } from "@/hooks/use-phone-validation";
import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const PhoneNumberScreen = () => {
  const {
    phoneNumber,
    handlePhoneNumberChange,
    error,
    isValid,
    validatePhone,
  } = usePhoneValidation();

  const handleSendPhoneNumber = () => {
    if (validatePhone(phoneNumber)) {
      console.log("Phone Number Submitted:", phoneNumber);
      
      Keyboard.dismiss();
      router.push("/(auth)/verification-otp");
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.contentContainer}>
          <BackButton color="black" size={48} />
          <Image
            source={require("../../assets/images/phone_number_bg.png")}
            style={styles.imageBg}
          />
          <View style={styles.content}>
            <Text style={styles.phoneTitle}>Enter your phone number</Text>
            <View style={styles.phoneInputWrapper}>
              <PhoneInput
                onChangeText={handlePhoneNumberChange}
                value={phoneNumber}
                error={error}
              />
            </View>
            <ButtonCustom
              title="Send"
              onPress={handleSendPhoneNumber}
              // mainColor="#53B175"
              disabled={!isValid()}
              key="send-button"
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  phoneTitle: {
    fontSize: 28,
    fontWeight: "600",
  },
  phoneInputWrapper: {
    marginVertical: 48,
  },
  imageBg: {
    width: "100%",
    height: 150,
  },
});

export default PhoneNumberScreen;
