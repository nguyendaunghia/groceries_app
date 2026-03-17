import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const OnBoardingScreen = () => {
  const onNavigateToAuth = () => {
    console.log("Navigate to Auth");

    router.replace("/(auth)");
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/onboarding_img.png")}
        style={styles.image}
      />
      <View style={styles.subContainer}>
        <Image
          source={require("../../assets/images/carrot.png")}
          style={styles.subImg}
          contentFit="contain"
        />
        <Text style={styles.mainText}>Welcome</Text>
        <Text style={styles.mainText}>to our store</Text>
        <Text style={styles.subText}>
          Get your groceries in as fast as one hour
        </Text>
        <Pressable style={styles.button} onPress={() => onNavigateToAuth()}>
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default OnBoardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  subContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingHorizontal: 30,
    paddingBottom: 80,
  },
  subImg: {
    width: 48,
    height: 56,
    marginBottom: 20,
  },
  mainText: {
    fontSize: 48,
    fontWeight: "600",
    color: "#FFFFFF",
    lineHeight: 56,
  },
  subText: {
    fontSize: 16,
    color: "#FCFCFC",
    opacity: 0.7,
    marginTop: 8,
    marginBottom: 32,
  },
  button: {
    backgroundColor: "#53B175",
    width: "100%",
    paddingVertical: 24,
    borderRadius: 19,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
  },
});
