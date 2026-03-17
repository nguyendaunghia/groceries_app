import FontAwesome from "@expo/vector-icons/FontAwesome";
import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet } from "react-native";

interface BackButtonProps {
  onPress?: () => void;
  color?: string;
  size?: number;
}
const BackButton = ({ onPress, color, size }: BackButtonProps) => {
  const handlePress = () => {
    if (onPress) {
      onPress();
    } else router.back();
  };
  return (
    <Pressable style={styles.backButton} onPress={handlePress}>
      <FontAwesome name="angle-left" size={size} color={color} />
    </Pressable>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  backButton: {
    position: "absolute",
    top: 60,
    left: 16,
    zIndex: 10,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignContent: "center",
  },
});
