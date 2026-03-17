import React, { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, TextInput, TouchableOpacity, View, } from "react-native";

interface OTPInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  length?: number;
  disabled?: boolean;
  onResendOTP?: () => void;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  value,
  onChange,
  length = 5,
  disabled = false,
  onResendOTP,
}) => {
  const inputRefs = useRef<TextInput[]>([]);
  const animatedValues = useRef<Animated.Value[]>([]);
  const [countdown, setCountdown] = useState(60);
  const [isResendActive, setIsResendActive] = useState(false);

  // Initialize animation values
  useEffect(() => {
    animatedValues.current = Array(length)
      .fill(0)
      .map(() => new Animated.Value(0));
  }, [length]);

  // Countdown timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0 && !isResendActive) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setIsResendActive(true);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [countdown, isResendActive]);

  const handleResendOTP = () => {
    if (isResendActive && onResendOTP) {
      onResendOTP();
      setCountdown(60);
      setIsResendActive(false);
      // Focus on first input after a small delay to ensure state is updated
      setTimeout(() => {
        focusInput(0);
      }, 50);
    }
  };

  const focusInput = (index: number) => {
    if (inputRefs.current[index]) {
      inputRefs.current[index].focus();

      // Trigger animation
      Animated.sequence([
        Animated.timing(animatedValues.current[index], {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValues.current[index], {
          toValue: 0,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  const handleChange = (text: string, index: number) => {
    const newValue = [...value];
    newValue[index] = text;
    onChange(newValue);

    if (text && index < length - 1) {
      focusInput(index + 1);
    }
  };

  const handleKeyPress = (event: any, index: number) => {
    if (event.nativeEvent.key === "Backspace" && !value[index] && index > 0) {
      focusInput(index - 1);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        {Array(length)
          .fill(0)
          .map((_, index) => {
            const animatedStyle = {
              transform: [
                {
                  scale:
                    animatedValues.current[index]?.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [1, 1.1, 1],
                    }) || 1,
                },
              ],
            };

            return (
              <Animated.View
                key={index}
                style={[styles.inputContainer, animatedStyle]}
              >
                <TextInput
                  ref={(ref) => {
                    if (ref) inputRefs.current[index] = ref;
                  }}
                  style={[styles.input, value[index] ? styles.filledInput : {}]}
                  maxLength={1}
                  keyboardType="number-pad"
                  onChangeText={(text) => handleChange(text, index)}
                  onKeyPress={(event) => handleKeyPress(event, index)}
                  value={value[index]}
                  editable={!disabled}
                  selectTextOnFocus
                  placeholder="●"
                //   placeholderTextColor={theme.colors.secondaryText}
                />
              </Animated.View>
            );
          })}
      </View>
      <TouchableOpacity
        onPress={handleResendOTP}
        disabled={!isResendActive}
        style={styles.resendContainer}
      >
        <Text
        //   variant="sm"
          style={{
            // color: theme.colors.navyBlueLine,
            // fontFamily: FONTS.SemiBold,
            opacity: isResendActive ? 1 : 0.5,
          }}
        >
          {isResendActive ? "Resend OTP" : `Resend OTP in ${countdown}s`}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

// const styles = StyleSheet.create(({ colors }) => ({
//   mainContainer: {
//     width: "100%",
//   },
//   container: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     width: "100%",
//     marginVertical: 20,
//   },
//   inputContainer: {
//     width: 66,
//     height: 80,
//   },
//   input: {
//     width: "100%",
//     height: "100%",
//     borderRadius: 10,
//     backgroundColor: colors.white,
//     textAlign: "center",
//     fontSize: 24,
//     fontWeight: "600",
//     color: colors.typography,
//   },
//   filledInput: {
//     backgroundColor: colors.white,
//     borderColor: colors.primary,
//   },
//   resendContainer: {
//     alignItems: "center",
//   },
// }));
const styles = StyleSheet.create({
  mainContainer: {
    width: "100%",
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginVertical: 20,
  },
  inputContainer: {
    width: 66,
    height: 80,
  },
  input: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    textAlign: "center",
    fontSize: 24,
    fontWeight: "600",
    color: "#000000",
  },
  filledInput: {
    backgroundColor: "#FFFFFF",
    borderColor: "#53B175",
  },
  resendContainer: {
    alignItems: "flex-end",
  },
})
