import { useState } from "react"

const useOTPValidation = (length: number) => {
    const [otp, setOtp] = useState<string[]>(Array(length).fill(""))
    const [error, setError] = useState<string | null>(null)

    const validateOTP = (otpValues: string[]): boolean => {
        const otpString = otpValues.join("")

        if (otpString.length !== length) {
            setError(`OTP must be ${length} digits long.`)
            return false
        }

        if (!/^\d+$/.test(otpString)) {
            setError("OTP must contain only digits.")
            return false
        }

        setError(null)
        return true
    }

    const handleOtpChange = (values: string[]) => {
        setOtp(values)
        if (error) {
            setError(null)
        }
    }

    const isValid = () => {
        const otpString = otp.join("")
        return otpString.length === length && /^\d+$/.test(otpString)
    }

    return {
        otp,
        handleOtpChange,
        error,
        isValid,
        validateOTP,
    }
}

export default useOTPValidation