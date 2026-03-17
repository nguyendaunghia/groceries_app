import React from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    TextStyle,
    ViewStyle,
} from "react-native";

interface ButtonCustomProps {
  onPress: () => void;
  title: string;
  mainColor?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const ButtonCustom: React.FC<ButtonCustomProps> = ({
  onPress,
  title,
  mainColor = "#53B175",
  icon,
  disabled,
  style,
  textStyle,
}: ButtonCustomProps) => {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        { backgroundColor: mainColor },
        pressed && styles.buttonPressed,
        disabled && styles.buttonDisabled,
        styles.button,
        style,
      ]}
    >
      {icon && icon}
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
};

export default ButtonCustom;

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
    paddingHorizontal: 24,
    borderRadius: 19,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    flex: 1,
    textAlign: "center",
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});
