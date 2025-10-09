import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Plus, Minus, Trash2, MapPin } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useBasket } from '@/contexts/BasketContext';
import { getVendorById } from '@/data/mockData';

export default function BasketScreen() {
  const { colors } = useTheme();
  const { basketItems, basketTotal, updateBasketItem, removeFromBasket, clearBasket, createOrder } = useBasket();
  const insets = useSafeAreaInsets();
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [deliveryNotes, setDeliveryNotes] = useState('');

  const handleUpdateQuantity = async (dishId: string, quantity: number) => {
    await updateBasketItem(dishId, quantity);
  };

  const handleItemPress = (vendorId: string) => {
    router.push(`/vendor/${vendorId}` as any);
  };

  const handleRemoveItem = async (dishId: string) => {
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from your basket?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => removeFromBasket(dishId) },
      ]
    );
  };

  const handleClearBasket = () => {
    Alert.alert(
      'Clear Basket',
      'Are you sure you want to remove all items from your basket?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear All', style: 'destructive', onPress: clearBasket },
      ]
    );
  };

  const handleCheckout = async () => {
    if (basketItems.length === 0) return;

    // Get vendor name from first item (assuming all items are from same vendor)
    const firstItem = basketItems[0];
    const vendor = getVendorById(firstItem.dish.vendorId);
    const vendorName = vendor?.name || 'Unknown Vendor';

    try {
      const order = await createOrder(vendorName);
      router.push(`/order-confirmation?orderId=${order.id}` as any);
    } catch (error) {
      Alert.alert('Error', 'Failed to create order. Please try again.');
    }
  };

  const handleContinueShopping = () => {
    router.push('/(tabs)/home' as any);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingTop: Math.max(16, insets.top + 16),
      paddingBottom: 16,
      backgroundColor: colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: 'bold' as const,
      color: colors.text,
      flex: 1,
      textAlign: 'center',
    },
    clearButton: {
      padding: 8,
    },
    clearButtonText: {
      color: colors.secondary,
      fontSize: 14,
      fontWeight: '600' as const,
    },
    content: {
      flex: 1,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
    },
    emptyText: {
      fontSize: 18,
      fontWeight: '600' as const,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: 8,
    },
    emptySubtext: {
      fontSize: 14,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: 24,
    },
    continueShoppingButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: 20,
    },
    continueShoppingText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600' as const,
    },
    basketItems: {
      padding: 16,
    },
    basketItem: {
      flexDirection: 'row',
      backgroundColor: colors.surface,
      borderRadius: 12,
      marginBottom: 16,
      padding: 12,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    itemImage: {
      width: 70,
      height: 70,
      borderRadius: 8,
      marginRight: 12,
      backgroundColor: colors.primary,
    },
    itemInfo: {
      flex: 1,
    },
    itemName: {
      fontSize: 16,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginBottom: 4,
    },
    itemCustomizations: {
      fontSize: 13,
      color: colors.textSecondary,
      lineHeight: 18,
      marginBottom: 8,
    },
    itemPrice: {
      fontSize: 16,
      fontWeight: 'bold' as const,
      color: colors.primary,
      marginBottom: 8,
    },
    itemControls: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    quantityControls: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.background,
      borderRadius: 24,
      paddingHorizontal: 8,
      paddingVertical: 6,
    },
    quantityButton: {
      backgroundColor: colors.background,
      borderRadius: 20,
      width: 36,
      height: 36,
      justifyContent: 'center',
      alignItems: 'center',
    },
    quantityText: {
      fontSize: 18,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginHorizontal: 20,
      minWidth: 24,
      textAlign: 'center',
    },
    removeButton: {
      padding: 8,
    },
    itemTotal: {
      fontSize: 16,
      fontWeight: 'bold' as const,
      color: colors.primary,
    },
    summary: {
      backgroundColor: colors.surface,
      padding: 20,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingBottom: Math.max(20, insets.bottom + 20),
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    summaryLabel: {
      fontSize: 16,
      color: colors.textSecondary,
    },
    summaryValue: {
      fontSize: 16,
      fontWeight: '600' as const,
      color: colors.text,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      marginBottom: 20,
    },
    totalLabel: {
      fontSize: 18,
      fontWeight: 'bold' as const,
      color: colors.text,
    },
    totalValue: {
      fontSize: 20,
      fontWeight: 'bold' as const,
      color: colors.primary,
    },
    checkoutButton: {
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
    checkoutButtonText: {
      color: '#FFFFFF',
      fontSize: 18,
      fontWeight: 'bold' as const,
    },
    deliverySection: {
      backgroundColor: colors.surface,
      padding: 16,
      marginBottom: 16,
      borderRadius: 12,
    },
    deliveryMethodContainer: {
      flexDirection: 'row',
      gap: 12,
      marginBottom: 16,
    },
    deliveryMethodButton: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 24,
      backgroundColor: colors.background,
      borderWidth: 2,
      borderColor: colors.border,
      alignItems: 'center',
    },
    deliveryMethodButtonActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    deliveryMethodText: {
      fontSize: 16,
      fontWeight: '600' as const,
      color: colors.text,
    },
    deliveryMethodTextActive: {
      color: '#FFFFFF',
    },
    deliveryDetailsTitle: {
      fontSize: 16,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginBottom: 12,
    },
    locationRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 12,
      paddingHorizontal: 16,
      backgroundColor: colors.background,
      borderRadius: 8,
      marginBottom: 12,
    },
    locationLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    locationText: {
      fontSize: 15,
      color: colors.text,
      fontWeight: '500' as const,
    },
    mapContainer: {
      height: 120,
      backgroundColor: colors.border,
      borderRadius: 8,
      marginBottom: 12,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
    },
    mapPlaceholder: {
      width: '100%',
      height: '100%',
      backgroundColor: '#E5E5E5',
      borderRadius: 8,
    },
    mapPin: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      marginLeft: -12,
      marginTop: -24,
    },
    adjustLocationButton: {
      position: 'absolute',
      bottom: 12,
      alignSelf: 'center',
      backgroundColor: colors.text,
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 8,
    },
    adjustLocationText: {
      color: colors.surface,
      fontSize: 14,
      fontWeight: '600' as const,
    },
    notesInput: {
      backgroundColor: colors.background,
      borderRadius: 8,
      padding: 12,
      fontSize: 14,
      color: colors.text,
      minHeight: 50,
      textAlignVertical: 'top',
      borderWidth: 1,
      borderColor: colors.border,
    },
  });

  if (basketItems.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={{ width: 40 }} />
          <Text style={styles.headerTitle}>Your Basket</Text>
          <View style={{ width: 40 }} />
        </View>
        
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your basket is empty</Text>
          <Text style={styles.emptySubtext}>
            Add some delicious items to get started
          </Text>
          <TouchableOpacity
            style={styles.continueShoppingButton}
            onPress={handleContinueShopping}
            testID="continue-shopping-button"
          >
            <Text style={styles.continueShoppingText}>Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Calculate delivery fee (using first vendor's fee)
  const firstItem = basketItems[0];
  const vendor = getVendorById(firstItem.dish.vendorId);
  const deliveryFee = vendor?.deliveryFee || 0;
  const subtotal = basketTotal;
  const total = subtotal + deliveryFee;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{ width: 40 }} />
        <Text style={styles.headerTitle}>Your Basket</Text>
        <TouchableOpacity style={styles.clearButton} onPress={handleClearBasket}>
          <Text style={styles.clearButtonText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.basketItems}>
          {basketItems.map((item) => (
            <TouchableOpacity 
              key={item.dish.id} 
              style={styles.basketItem}
              onPress={() => handleItemPress(item.dish.vendorId)}
              activeOpacity={0.7}
            >
              <Image source={{ uri: item.dish.image }} style={styles.itemImage} />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.dish.name}</Text>
                <Text style={styles.itemCustomizations}>
                  With Koose, Kulikuli only (special package)-Small x1, Kulikuli only (special package)-Large x1, Koose only x1
                </Text>
                <Text style={styles.itemPrice}>
                  GHS {(item.dish.price * item.quantity).toFixed(1)}
                </Text>
                <View style={styles.itemControls}>
                  <View style={styles.quantityControls}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={(e) => {
                        e.stopPropagation();
                        handleUpdateQuantity(item.dish.id, item.quantity - 1);
                      }}
                      testID={`decrease-${item.dish.id}`}
                    >
                      <Minus size={18} color={colors.text} />
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={(e) => {
                        e.stopPropagation();
                        handleUpdateQuantity(item.dish.id, item.quantity + 1);
                      }}
                      testID={`increase-${item.dish.id}`}
                    >
                      <Plus size={18} color={colors.text} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.deliverySection}>
          <View style={styles.deliveryMethodContainer}>
            <TouchableOpacity
              style={[
                styles.deliveryMethodButton,
                deliveryMethod === 'delivery' && styles.deliveryMethodButtonActive
              ]}
              onPress={() => setDeliveryMethod('delivery')}
            >
              <Text style={[
                styles.deliveryMethodText,
                deliveryMethod === 'delivery' && styles.deliveryMethodTextActive
              ]}>
                Delivery
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.deliveryMethodButton,
                deliveryMethod === 'pickup' && styles.deliveryMethodButtonActive
              ]}
              onPress={() => setDeliveryMethod('pickup')}
            >
              <Text style={[
                styles.deliveryMethodText,
                deliveryMethod === 'pickup' && styles.deliveryMethodTextActive
              ]}>
                Pickup
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.deliveryDetailsTitle}>Delivery details</Text>
          
          <TouchableOpacity style={styles.locationRow}>
            <View style={styles.locationLeft}>
              <MapPin size={20} color={colors.primary} />
              <Text style={styles.locationText}>Current location</Text>
            </View>
            <Text style={styles.locationText}>›</Text>
          </TouchableOpacity>

          <View style={styles.mapContainer}>
            <View style={styles.mapPlaceholder} />
            <View style={styles.mapPin}>
              <MapPin size={24} color={colors.primary} fill={colors.primary} />
            </View>
            <TouchableOpacity style={styles.adjustLocationButton}>
              <Text style={styles.adjustLocationText}>Adjust location</Text>
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.notesInput}
            placeholder="Delivery notes"
            placeholderTextColor={colors.textSecondary}
            value={deliveryNotes}
            onChangeText={setDeliveryNotes}
            multiline
          />
        </View>
      </ScrollView>

      <View style={styles.summary}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>GH₵{subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery Fee</Text>
          <Text style={styles.summaryValue}>GH₵{deliveryFee.toFixed(2)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>GH₵{total.toFixed(2)}</Text>
        </View>
        
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={handleCheckout}
          testID="checkout-button"
        >
          <Text style={styles.checkoutButtonText}>Place Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}