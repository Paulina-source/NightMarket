import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Image,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CheckCircle, Home, ShoppingBag } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useBasket } from '@/contexts/BasketContext';

export default function OrderConfirmationScreen() {
  const { colors } = useTheme();
  const { orders } = useBasket();
  const insets = useSafeAreaInsets();
  const { orderId } = useLocalSearchParams();
  
  const [scaleAnim] = useState(new Animated.Value(0));
  const [fadeAnim] = useState(new Animated.Value(0));

  const order = orders.find(o => o.id === orderId);

  useEffect(() => {
    // Animate the success icon and content
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleGoHome = () => {
    router.push('/(tabs)/home' as any);
  };

  const handleViewOrders = () => {
    router.push('/(tabs)/orders' as any);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
      paddingTop: Math.max(32, insets.top + 32),
      paddingBottom: Math.max(32, insets.bottom + 32),
    },
    successIcon: {
      width: 120,
      height: 120,
      borderRadius: 60,
      backgroundColor: colors.accent + '20',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 32,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold' as const,
      color: colors.text,
      textAlign: 'center',
      marginBottom: 16,
    },
    subtitle: {
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: 24,
      marginBottom: 32,
    },
    orderDetails: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 20,
      width: '100%',
      marginBottom: 32,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    orderHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
      paddingBottom: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    orderNumber: {
      fontSize: 18,
      fontWeight: 'bold' as const,
      color: colors.text,
    },
    orderStatus: {
      backgroundColor: colors.primary + '20',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 16,
    },
    orderStatusText: {
      fontSize: 12,
      fontWeight: '600' as const,
      color: colors.primary,
      textTransform: 'capitalize' as const,
    },
    vendorName: {
      fontSize: 16,
      fontWeight: '600' as const,
      color: colors.text,
      marginBottom: 8,
    },
    orderTotal: {
      fontSize: 20,
      fontWeight: 'bold' as const,
      color: colors.primary,
      marginBottom: 16,
    },
    estimatedTime: {
      fontSize: 14,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    orderItems: {
      marginBottom: 16,
    },
    orderItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    itemImage: {
      width: 40,
      height: 40,
      borderRadius: 8,
      marginRight: 12,
    },
    itemInfo: {
      flex: 1,
    },
    itemName: {
      fontSize: 14,
      fontWeight: '600' as const,
      color: colors.text,
    },
    itemQuantity: {
      fontSize: 12,
      color: colors.textSecondary,
    },
    itemPrice: {
      fontSize: 14,
      fontWeight: 'bold' as const,
      color: colors.text,
    },
    buttonContainer: {
      width: '100%',
      gap: 12,
    },
    primaryButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    primaryButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold' as const,
    },
    secondaryButton: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
    },
    secondaryButtonText: {
      color: colors.text,
      fontSize: 16,
      fontWeight: '600' as const,
    },
    buttonIcon: {
      marginRight: 8,
    },
    buttonContent: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  });

  if (!order) {
    return (
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Order not found</Text>
          <TouchableOpacity style={styles.primaryButton} onPress={handleGoHome}>
            <Text style={styles.primaryButtonText}>Go Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Animated.View
          style={[
            styles.successIcon,
            {
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <CheckCircle size={60} color={colors.accent} />
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnim, alignItems: 'center' }}>
          <Text style={styles.title}>Order Confirmed! 🎉</Text>
          <Text style={styles.subtitle}>
            Your delicious meal is being prepared and will be delivered soon.
          </Text>

          <View style={styles.orderDetails}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderNumber}>
                Order #{order.id.split('_')[1]}
              </Text>
              <View style={styles.orderStatus}>
                <Text style={styles.orderStatusText}>{order.status}</Text>
              </View>
            </View>

            <Text style={styles.vendorName}>{order.vendorName}</Text>
            <Text style={styles.orderTotal}>
              Total: GH₵{order.total.toFixed(2)}
            </Text>

            <View style={styles.orderItems}>
              {order.items.slice(0, 3).map((item, index) => (
                <View key={index} style={styles.orderItem}>
                  <Image
                    source={{ uri: item.dish.image }}
                    style={styles.itemImage}
                  />
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName}>{item.dish.name}</Text>
                    <Text style={styles.itemQuantity}>
                      Qty: {item.quantity}
                    </Text>
                  </View>
                  <Text style={styles.itemPrice}>
                    GH₵{(item.dish.price * item.quantity).toFixed(2)}
                  </Text>
                </View>
              ))}
              {order.items.length > 3 && (
                <Text style={styles.itemQuantity}>
                  +{order.items.length - 3} more items
                </Text>
              )}
            </View>

            <Text style={styles.estimatedTime}>
              Estimated delivery: 25-35 minutes
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleViewOrders}
              testID="view-orders-button"
            >
              <View style={styles.buttonContent}>
                <ShoppingBag size={20} color="#FFFFFF" style={styles.buttonIcon} />
                <Text style={styles.primaryButtonText}>Track Your Order</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handleGoHome}
              testID="continue-shopping-button"
            >
              <View style={styles.buttonContent}>
                <Home size={20} color={colors.text} style={styles.buttonIcon} />
                <Text style={styles.secondaryButtonText}>Continue Shopping</Text>
              </View>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </View>
  );
}