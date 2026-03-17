import { useState } from "react";

export const usePhoneValidation = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState<string | null>(null);

  const validatePhone = (phoneNumber: string): boolean => {
    const cleanPhoneNumber = phoneNumber.replace(/[\s-]/g, "");

    if (!cleanPhoneNumber) {
      setError("Phone number is required.");
      return false;
    }

    if (cleanPhoneNumber.length < 10 || cleanPhoneNumber.length > 15) {
      setError("Phone number must be between 10 and 15 digits.");
      return false;
    }

    if (!/^\d+$/.test(cleanPhoneNumber)) {
      setError("Phone number must contain only digits");
      return false;
    }

    setError("");
    return true;
  };

  const handlePhoneNumberChange = (text: string) => {
    setPhoneNumber(text);
    if (error) {
      setError(null);
    }
  };

   const isValid = () => {
    const cleanPhone = phoneNumber.replace(/[\s-]/g, "");
    return cleanPhone.length >= 10 && cleanPhone.length <= 15 && /^\d+$/.test(cleanPhone);
  };

  return {
    phoneNumber,
    handlePhoneNumberChange,
    error,
    isValid,
    validatePhone,
  };
};
