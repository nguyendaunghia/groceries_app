import BackButton from "@/components/back-button";
import ButtonCustom from "@/components/button-custom";
import { OTPInput } from "@/components/otp-input";
import useOTPValidation from "@/hooks/use-otp-validation";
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

const VerificationOtpScreen = () => {
  const { otp, handleOtpChange, error, isValid, validateOTP } =
    useOTPValidation(5);
  const handleSendOtp = () => {
    if (validateOTP(otp)) {
      Keyboard.dismiss();
      console.log("OTP Submitted:", otp.join(""));
      router.push("/(auth)/select-location");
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
            <Text style={styles.phoneTitle}>Enter your 5-digit code</Text>
            <View style={styles.phoneInputWrapper}>
              <OTPInput value={otp} onChange={handleOtpChange} />
            </View>
            <ButtonCustom
              title="Confirm"
              onPress={handleSendOtp}
              disabled={!isValid()}
              key="send-button"
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default VerificationOtpScreen;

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
