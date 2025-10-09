import { Redirect } from 'expo-router';
import { useUser } from '@/contexts/UserContext';

export default function Index() {
  const { user, isAuthenticated, isOtpVerified, isLoading } = useUser();

  if (isLoading) {
    return null;
  }

  // If user is fully authenticated (OTP verified), go to home
  if (isAuthenticated && isOtpVerified) {
    return <Redirect href="/home" />;
  }

  // If user exists but OTP not verified, go to OTP screen
  if (user && !isOtpVerified) {
    return <Redirect href="/otp" />;
  }

  // Otherwise, go to landing
  return <Redirect href="/landing" />;
}