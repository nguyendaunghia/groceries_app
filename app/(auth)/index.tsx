import ButtonCustom from "@/components/button-custom";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";

const SCREEN_HEIGHT = Dimensions.get("window").height;
const GOOGLE_COLOR = "#5383EC";
const FACEBOOK_COLOR = "#4A66AC";
const PHONE_NUMBER_COLOR = "#53B175";

const LOGIN_METHOD = [
  {
    index: 0,
    name: "Continue with Phone Number",
    icon: "phone",
    color: PHONE_NUMBER_COLOR,
    action: () => {
      router.push("/(auth)/phone-number");
    },
  },
  {
    index: 1,
    name: "Continue with Google",
    icon: "google",
    color: GOOGLE_COLOR,
    action: () => {},
  },
  {
    index: 2,
    name: "Continue with Facebook",
    icon: "facebook-f",
    color: FACEBOOK_COLOR,
    action: () => {},
  },
];

const SignInScreen = () => {
  
  const renderSocialMediaButtons = () => {
    return LOGIN_METHOD.map((method) => (
      <ButtonCustom
        key={method.index}
        title={method.name}
        mainColor={method.color}
        icon={<FontAwesome name={method.icon} size={24} color="white" />}
        onPress={method.action}
      />
    ));
  };

  return (
    <ScrollView style={styles.container}>
      <Image
        source={require("../../assets/images/sign_in_bg.png")}
        style={styles.headerImg}
      />
      <View style={styles.signInContainer}>
        <Text style={styles.signInTitle}>Get your groceries</Text>
        <Text style={styles.signInTitle}>with nectar</Text>
        <View style={styles.socialMediaButtonsContainer}>
          {renderSocialMediaButtons()}
        </View>
      </View>
    </ScrollView>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  headerImg: {
    width: "100%",
    height: SCREEN_HEIGHT * 0.5,
  },
  signInContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  signInTitle: {
    fontSize: 26,
    fontWeight: "600",
    lineHeight: 35,
    color: "#181725",
  },
  socialMediaText: {
    textAlign: "center",
    marginVertical: 36,
    fontSize: 16,
    color: "#666",
  },
  socialMediaButtonsContainer: {
    gap: 16,
    marginTop: 24,
  },
  socialMediaButtons: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 24,
    borderRadius: 19,
  },
  socialMediaButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    flex: 1,
    textAlign: "center",
  },
});
