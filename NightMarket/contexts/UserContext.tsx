import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect, useCallback, useMemo } from 'react';

export interface User {
  fullName: string;
  email: string;
  phone: string;
  initials: string;
  referralCode: string;
}

export const [UserProvider, useUser] = createContextHook(() => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const savedUser = await AsyncStorage.getItem('user');
      const otpVerified = await AsyncStorage.getItem('otpVerified');
      if (savedUser) {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        const verified = otpVerified === 'true';
        setIsOtpVerified(verified);
        setIsAuthenticated(verified);
      }
    } catch (error) {
      console.log('Error loading user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveUser = useCallback(async (userData: Omit<User, 'initials' | 'referralCode'>) => {
    const initials = userData.fullName
      .split(' ')
      .map(name => name.charAt(0).toUpperCase())
      .join('')
      .substring(0, 2);
    
    const referralCode = `NM${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    
    const fullUserData: User = {
      ...userData,
      initials,
      referralCode,
    };

    setUser(fullUserData);
    // Don't set authenticated until OTP is verified
    
    try {
      await AsyncStorage.setItem('user', JSON.stringify(fullUserData));
    } catch (error) {
      console.log('Error saving user:', error);
    }
  }, []);

  const verifyOtp = useCallback(async () => {
    setIsOtpVerified(true);
    setIsAuthenticated(true);
    try {
      await AsyncStorage.setItem('otpVerified', 'true');
    } catch (error) {
      console.log('Error saving OTP verification:', error);
    }
  }, []);

  const logout = useCallback(async () => {
    setUser(null);
    setIsAuthenticated(false);
    setIsOtpVerified(false);
    try {
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('otpVerified');
      await AsyncStorage.removeItem('basket');
      await AsyncStorage.removeItem('orders');
    } catch (error) {
      console.log('Error during logout:', error);
    }
  }, []);

  const deleteAccount = useCallback(async () => {
    await logout();
  }, [logout]);

  return useMemo(() => ({
    user,
    isLoading,
    isAuthenticated,
    isOtpVerified,
    saveUser,
    verifyOtp,
    logout,
    deleteAccount,
  }), [user, isLoading, isAuthenticated, isOtpVerified, saveUser, verifyOtp, logout, deleteAccount]);
});