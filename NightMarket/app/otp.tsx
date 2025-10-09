import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, CheckCircle } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useUser } from '@/contexts/UserContext';

export default function OTPScreen() {
  const { colors } = useTheme();
  const { user, verifyOtp } = useUser();
  const insets = useSafeAreaInsets();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const inputRefs = useRef<TextInput[]>([]);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setInterval(() => {
      setResendTimer(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      Alert.alert('Error', 'Please enter the complete 6-digit code');
      return;
    }

    setIsLoading(true);
    
    // Animate button
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Mock verification - accept any 6-digit code and navigate to home
    setTimeout(async () => {
      await verifyOtp();
      setIsLoading(false);
      router.replace('/(tabs)/home' as any);
    }, 2000);
  };

  const handleResend = () => {
    if (resendTimer > 0) return;
    
    setResendTimer(30);
    Alert.alert('Code Sent', 'A new verification code has been sent to your phone');
  };

  const handleBack = () => {
    router.push('/landing' as any);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    gradient: {
      flex: 1,
    },
    content: {
      flex: 1,
      padding: 24,
      paddingTop: Math.max(24, insets.top + 20),
      paddingBottom: Math.max(24, insets.bottom),
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 40,
    },
    backButton: {
      padding: 8,
      marginRight: 16,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold' as const,
      color: colors.text,
    },
    mainContent: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    iconContainer: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: colors.primary + '20',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 32,
    },
    heading: {
      fontSize: 28,
      fontWeight: 'bold' as const,
      color: colors.text,
      textAlign: 'center',
      marginBottom: 16,
    },
    description: {
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: 24,
      marginBottom: 8,
    },
    phoneNumber: {
      fontSize: 16,
      fontWeight: '600' as const,
      color: colors.primary,
      textAlign: 'center',
      marginBottom: 40,
    },
    otpContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 12,
      marginBottom: 32,
    },
    otpInput: {
      width: 50,
      height: 60,
      borderRadius: 12,
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.border,
      textAlign: 'center',
      fontSize: 24,
      fontWeight: 'bold' as const,
      color: colors.text,
    },
    otpInputFocused: {
      borderColor: colors.primary,
    },
    otpInputFilled: {
      borderColor: colors.accent,
      backgroundColor: colors.accent + '10',
    },
    verifyButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginBottom: 24,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    verifyButtonDisabled: {
      backgroundColor: colors.textSecondary,
      shadowOpacity: 0,
      elevation: 0,
    },
    verifyButtonText: {
      color: '#FFFFFF',
      fontSize: 18,
      fontWeight: 'bold' as const,
    },
    resendContainer: {
      alignItems: 'center',
    },
    resendText: {
      fontSize: 16,
      color: colors.textSecondary,
      marginBottom: 8,
    },
    resendButton: {
      padding: 8,
    },
    resendButtonText: {
      fontSize: 16,
      fontWeight: '600' as const,
      color: resendTimer > 0 ? colors.textSecondary : colors.primary,
    },
  });

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.background, colors.surface]}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <ArrowLeft size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={styles.title}>Verification</Text>
          </View>

          <View style={styles.mainContent}>
            <View style={styles.iconContainer}>
              <CheckCircle size={40} color={colors.primary} />
            </View>

            <Text style={styles.heading}>Enter Verification Code</Text>
            <Text style={styles.description}>
              We&apos;ve sent a 6-digit code to
            </Text>
            <Text style={styles.phoneNumber}>{user?.phone}</Text>

            <View style={styles.otpContainer}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => {
                    if (ref) inputRefs.current[index] = ref;
                  }}
                  style={[
                    styles.otpInput,
                    digit && styles.otpInputFilled,
                  ]}
                  value={digit}
                  onChangeText={(value) => handleOtpChange(value, index)}
                  onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                  keyboardType="numeric"
                  maxLength={1}
                  selectTextOnFocus
                  testID={`otp-input-${index}`}
                />
              ))}
            </View>

            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <TouchableOpacity
                style={[
                  styles.verifyButton,
                  isLoading && styles.verifyButtonDisabled,
                ]}
                onPress={handleVerify}
                disabled={isLoading}
                testID="verify-button"
              >
                <Text style={styles.verifyButtonText}>
                  {isLoading ? 'Verifying...' : 'Verify Code'}
                </Text>
              </TouchableOpacity>
            </Animated.View>

            <View style={styles.resendContainer}>
              <Text style={styles.resendText}>
                Didn&apos;t receive the code?
              </Text>
              <TouchableOpacity
                style={styles.resendButton}
                onPress={handleResend}
                disabled={resendTimer > 0}
                testID="resend-button"
              >
                <Text style={styles.resendButtonText}>
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend Code'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}