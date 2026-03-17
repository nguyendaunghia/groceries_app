import { Stack } from "expo-router";
import React from "react";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="phone-number" />
      <Stack.Screen name="verification-otp" />
      <Stack.Screen name="select-location" />
    </Stack>
  );
}
