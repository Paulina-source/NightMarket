import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  User,
  Mail,
  Phone,
  Gift,
  Shield,
  HelpCircle,
  LogOut,
  Trash2,
  Moon,
  Sun,
} from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useUser } from '@/contexts/UserContext';

export default function SettingsScreen() {
  const { colors, theme, toggleTheme } = useTheme();
  const { user, logout, deleteAccount } = useUser();
  const insets = useSafeAreaInsets();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your account? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: deleteAccount },
      ]
    );
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      paddingTop: Math.max(16, insets.top + 16),
      paddingHorizontal: 16,
      paddingBottom: Math.max(16, insets.bottom),
    },
    header: {
      alignItems: 'center',
      marginBottom: 32,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginBottom: 8,
    },
    themeToggleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    themeIcon: {
      padding: 4,
    },
    profileSection: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 20,
      marginBottom: 24,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    profileHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    avatar: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
    },
    avatarText: {
      fontSize: 24,
      fontWeight: 'bold' as const,
      color: '#FFFFFF',
    },
    profileInfo: {
      flex: 1,
    },
    userName: {
      fontSize: 20,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginBottom: 4,
    },
    userEmail: {
      fontSize: 14,
      color: colors.textSecondary,
    },
    profileDetails: {
      gap: 12,
    },
    profileItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    profileItemText: {
      fontSize: 16,
      color: colors.text,
    },
    section: {
      marginBottom: 24,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginBottom: 12,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      padding: 16,
      borderRadius: 12,
      marginBottom: 8,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    menuItemIcon: {
      marginRight: 16,
    },
    menuItemText: {
      flex: 1,
      fontSize: 16,
      color: colors.text,
    },
    menuItemSwitch: {
      marginLeft: 'auto',
    },
    dangerItem: {
      backgroundColor: colors.secondary + '10',
    },
    dangerText: {
      color: colors.secondary,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <View style={styles.themeToggleContainer}>
            <TouchableOpacity style={styles.themeIcon} onPress={toggleTheme}>
              <Sun size={20} color={theme === 'light' ? colors.primary : colors.textSecondary} />
            </TouchableOpacity>
            <Switch
              value={theme === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.surface}
              testID="theme-switch"
            />
            <TouchableOpacity style={styles.themeIcon} onPress={toggleTheme}>
              <Moon size={20} color={theme === 'dark' ? colors.primary : colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        {user && (
          <View style={styles.profileSection}>
            <View style={styles.profileHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{user.initials}</Text>
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.userName}>{user.fullName}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
              </View>
            </View>

            <View style={styles.profileDetails}>
              <View style={styles.profileItem}>
                <Mail size={20} color={colors.textSecondary} />
                <Text style={styles.profileItemText}>{user.email}</Text>
              </View>
              <View style={styles.profileItem}>
                <Phone size={20} color={colors.textSecondary} />
                <Text style={styles.profileItemText}>{user.phone}</Text>
              </View>
              <View style={styles.profileItem}>
                <Gift size={20} color={colors.textSecondary} />
                <Text style={styles.profileItemText}>
                  Referral Code: {user.referralCode}
                </Text>
              </View>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          
          <TouchableOpacity style={styles.menuItem} testID="edit-profile">
            <User size={20} color={colors.textSecondary} style={styles.menuItemIcon} />
            <Text style={styles.menuItemText}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} testID="privacy-policy">
            <Shield size={20} color={colors.textSecondary} style={styles.menuItemIcon} />
            <Text style={styles.menuItemText}>Privacy Policy</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} testID="contact-support">
            <HelpCircle size={20} color={colors.textSecondary} style={styles.menuItemIcon} />
            <Text style={styles.menuItemText}>Contact Support</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Actions</Text>
          
          <TouchableOpacity
            style={styles.menuItem}
            onPress={handleLogout}
            testID="logout-button"
          >
            <LogOut size={20} color={colors.secondary} style={styles.menuItemIcon} />
            <Text style={[styles.menuItemText, styles.dangerText]}>Logout</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, styles.dangerItem]}
            onPress={handleDeleteAccount}
            testID="delete-account-button"
          >
            <Trash2 size={20} color={colors.secondary} style={styles.menuItemIcon} />
            <Text style={[styles.menuItemText, styles.dangerText]}>Delete Account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}