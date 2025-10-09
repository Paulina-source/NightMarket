import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Star, Clock, Plus, Minus, X } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useBasket } from '@/contexts/BasketContext';
import { getVendorById, getDishesByVendor } from '@/data/mockData';
import type { Dish } from '@/contexts/BasketContext';

interface DishOption {
  id: string;
  name: string;
  price: number;
}

interface DishCustomization {
  preferredChoice?: string;
  packaging?: string;
  addons: string[];
  note: string;
}

export default function VendorScreen() {
  const { colors } = useTheme();
  const { addToBasket, basketItems, updateBasketItem, basketItemCount, canAddFromVendor, currentVendorId } = useBasket();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams();
  
  const vendor = getVendorById(id as string);
  const dishes = getDishesByVendor(id as string);

  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [customization, setCustomization] = useState<DishCustomization>({
    addons: [],
    note: '',
  });

  const preferredChoices: DishOption[] = [
    { id: 'waakye', name: 'Waakye', price: 11 },
    { id: 'jollof', name: 'Jollof', price: 11 },
    { id: 'plain_rice', name: 'Plain Rice', price: 11 },
  ];

  const packagingOptions: DishOption[] = [
    { id: 'default', name: 'Default', price: 0 },
    { id: 'disposable', name: 'Disposable Plastic Pack', price: 2.5 },
  ];

  const addonOptions: DishOption[] = [
    { id: 'fish', name: 'Fish', price: 17.0 },
    { id: 'chicken', name: 'Chicken', price: 15.0 },
    { id: 'beef', name: 'Beef', price: 12.0 },
  ];

  const openDishModal = (dish: Dish) => {
    if (!canAddFromVendor(dish.vendorId)) {
      Alert.alert('Cannot Add Item', 'You have items from another vendor in your basket. Complete that order first to add items from this vendor.', [
        { text: 'OK', style: 'default' },
        { 
          text: 'View Basket', 
          style: 'default',
          onPress: () => router.push('/(tabs)/basket' as any)
        }
      ]);
      return;
    }
    setSelectedDish(dish);
    setQuantity(1);
    setCustomization({
      addons: [],
      note: '',
    });
    setModalVisible(true);
  };

  const closeDishModal = () => {
    setModalVisible(false);
    setSelectedDish(null);
  };

  const handleAddFromModal = async () => {
    if (!selectedDish) return;
    
    if (!customization.preferredChoice) {
      Alert.alert('Required Selection', 'Please select a preferred choice before adding to basket.');
      return;
    }
    
    const result = await addToBasket(selectedDish, quantity);
    if (result.success) {
      closeDishModal();
    } else if (result.message) {
      Alert.alert('Cannot Add Item', result.message, [
        { text: 'OK', style: 'default' },
        { 
          text: 'View Basket', 
          style: 'default',
          onPress: () => router.push('/(tabs)/basket' as any)
        }
      ]);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      position: 'relative',
    },
    headerImage: {
      width: '100%',
      height: 250,
    },
    headerOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.3)',
    },
    backButton: {
      position: 'absolute',
      top: Math.max(16, insets.top + 16),
      left: 16,
      backgroundColor: 'rgba(255,255,255,0.9)',
      borderRadius: 20,
      padding: 8,
      zIndex: 1,
    },
    content: {
      flex: 1,
    },
    vendorInfo: {
      backgroundColor: colors.surface,
      padding: 20,
      marginTop: -20,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 8,
    },
    vendorName: {
      fontSize: 24,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginBottom: 8,
    },
    vendorDescription: {
      fontSize: 16,
      color: colors.textSecondary,
      lineHeight: 22,
      marginBottom: 16,
    },
    vendorMeta: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    metaItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    metaText: {
      fontSize: 14,
      color: colors.text,
      fontWeight: '600' as const,
    },
    metaSubtext: {
      fontSize: 12,
      color: colors.textSecondary,
    },
    cuisineContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    cuisineTag: {
      backgroundColor: colors.primary + '20',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 16,
    },
    cuisineText: {
      fontSize: 12,
      color: colors.primary,
      fontWeight: '600' as const,
    },
    menuSection: {
      padding: 20,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginBottom: 16,
    },
    dishItem: {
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
    dishImage: {
      width: 80,
      height: 80,
      borderRadius: 8,
      marginRight: 12,
    },
    dishInfo: {
      flex: 1,
      justifyContent: 'space-between',
    },
    dishName: {
      fontSize: 16,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginBottom: 4,
    },
    dishDescription: {
      fontSize: 14,
      color: colors.textSecondary,
      lineHeight: 18,
      marginBottom: 8,
    },
    dishFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    dishPrice: {
      fontSize: 16,
      fontWeight: 'bold' as const,
      color: colors.primary,
    },
    addButton: {
      backgroundColor: colors.primary,
      borderRadius: 20,
      width: 40,
      height: 40,
      justifyContent: 'center',
      alignItems: 'center',
    },
    disabledButton: {
      backgroundColor: colors.border,
      opacity: 0.5,
    },
    quantityControls: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.background,
      borderRadius: 20,
      paddingHorizontal: 4,
      paddingVertical: 4,
    },
    quantityButton: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      width: 32,
      height: 32,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.primary,
    },
    quantityText: {
      fontSize: 16,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginHorizontal: 16,
      minWidth: 20,
      textAlign: 'center',
    },
    floatingBasket: {
      position: 'absolute',
      bottom: 16,
      left: 16,
      right: 16,
      backgroundColor: colors.primary,
      borderRadius: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 16,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    basketText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold' as const,
    },
    basketCount: {
      color: '#FFFFFF',
      fontSize: 14,
      opacity: 0.9,
    },
    errorText: {
      fontSize: 18,
      textAlign: 'center',
      marginTop: 100,
      color: colors.text,
    },
    vendorWarning: {
      position: 'absolute',
      bottom: 16,
      left: 16,
      right: 16,
      backgroundColor: colors.secondary + '20',
      borderRadius: 12,
      padding: 16,
      borderWidth: 1,
      borderColor: colors.secondary,
    },
    warningText: {
      color: colors.text,
      fontSize: 14,
      textAlign: 'center',
      marginBottom: 12,
      lineHeight: 20,
    },
    viewBasketButton: {
      backgroundColor: colors.secondary,
      borderRadius: 8,
      paddingVertical: 8,
      paddingHorizontal: 16,
      alignSelf: 'center',
    },
    viewBasketButtonText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '600' as const,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: colors.surface,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      maxHeight: '90%',
    },
    modalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    modalDishImage: {
      width: 60,
      height: 60,
      borderRadius: 30,
      marginRight: 12,
    },
    modalDishName: {
      flex: 1,
      fontSize: 18,
      fontWeight: 'bold' as const,
      color: colors.text,
    },
    closeButton: {
      padding: 8,
      backgroundColor: colors.background,
      borderRadius: 20,
    },
    modalBody: {
      padding: 20,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
      marginTop: 16,
    },
    sectionLabel: {
      fontSize: 16,
      fontWeight: '600' as const,
      color: colors.primary,
      marginRight: 8,
    },
    requiredBadge: {
      backgroundColor: colors.primary,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 4,
    },
    requiredText: {
      fontSize: 11,
      fontWeight: 'bold' as const,
      color: colors.surface,
    },
    sectionSubtext: {
      fontSize: 13,
      color: colors.textSecondary,
      marginBottom: 12,
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    optionLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    radioButton: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: colors.textSecondary,
      marginRight: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    radioButtonSelected: {
      borderColor: colors.primary,
    },
    radioButtonInner: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: colors.primary,
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 4,
      borderWidth: 2,
      borderColor: colors.textSecondary,
      marginRight: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkboxSelected: {
      borderColor: colors.primary,
      backgroundColor: colors.primary,
    },
    optionName: {
      fontSize: 15,
      color: colors.text,
    },
    optionPrice: {
      fontSize: 15,
      fontWeight: '600' as const,
      color: colors.text,
    },
    noteInput: {
      backgroundColor: colors.background,
      borderRadius: 8,
      padding: 12,
      fontSize: 14,
      color: colors.text,
      minHeight: 60,
      textAlignVertical: 'top',
      marginTop: 8,
    },
    modalFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 20,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      backgroundColor: colors.surface,
    },
    quantityControlsModal: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.background,
      borderRadius: 8,
      paddingHorizontal: 8,
      paddingVertical: 8,
    },
    quantityButtonModal: {
      backgroundColor: colors.surface,
      borderRadius: 8,
      width: 36,
      height: 36,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
    },
    quantityTextModal: {
      fontSize: 18,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginHorizontal: 20,
      minWidth: 30,
      textAlign: 'center',
    },
    addButtonModal: {
      backgroundColor: colors.textSecondary,
      borderRadius: 8,
      paddingVertical: 12,
      paddingHorizontal: 24,
      minWidth: 140,
      alignItems: 'center',
    },
    addButtonModalActive: {
      backgroundColor: colors.textSecondary,
    },
    addButtonModalText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold' as const,
    },
  });

  if (!vendor) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Vendor not found</Text>
      </View>
    );
  }

  const getItemQuantity = (dishId: string) => {
    const item = basketItems.find(item => item.dish.id === dishId);
    return item ? item.quantity : 0;
  };

  const handleUpdateQuantity = async (dishId: string, quantity: number) => {
    await updateBasketItem(dishId, quantity);
  };

  const handleBack = () => {
    router.back();
  };

  const handleBasketPress = () => {
    router.push('/(tabs)/basket' as any);
  };

  const renderDishItem = ({ item: dish }: { item: any }) => {
    const quantity = getItemQuantity(dish.id);
    
    return (
      <TouchableOpacity
        style={styles.dishItem}
        onPress={() => openDishModal(dish)}
        activeOpacity={0.7}
      >
        <Image source={{ uri: dish.image }} style={styles.dishImage} />
        <View style={styles.dishInfo}>
          <Text style={styles.dishName}>{dish.name}</Text>
          <Text style={styles.dishDescription} numberOfLines={2}>
            {dish.description}
          </Text>
          <View style={styles.dishFooter}>
            <Text style={styles.dishPrice}>GH₵{dish.price.toFixed(2)}</Text>
            
            {quantity === 0 ? (
              <TouchableOpacity
                style={[
                  styles.addButton,
                  !canAddFromVendor(dish.vendorId) && styles.disabledButton
                ]}
                onPress={(e) => {
                  e.stopPropagation();
                  openDishModal(dish);
                }}
                disabled={!canAddFromVendor(dish.vendorId)}
                testID={`add-${dish.id}`}
              >
                <Plus size={20} color={!canAddFromVendor(dish.vendorId) ? colors.textSecondary : "#FFFFFF"} />
              </TouchableOpacity>
            ) : (
              <View style={styles.quantityControls}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={(e) => {
                    e.stopPropagation();
                    handleUpdateQuantity(dish.id, quantity - 1);
                  }}
                  testID={`decrease-${dish.id}`}
                >
                  <Minus size={16} color={colors.primary} />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={(e) => {
                    e.stopPropagation();
                    handleUpdateQuantity(dish.id, quantity + 1);
                  }}
                  testID={`increase-${dish.id}`}
                >
                  <Plus size={16} color={colors.primary} />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderModal = () => {
    if (!selectedDish) return null;

    return (
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={closeDishModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Image source={{ uri: selectedDish.image }} style={styles.modalDishImage} />
              <Text style={styles.modalDishName}>{selectedDish.name}</Text>
              <TouchableOpacity style={styles.closeButton} onPress={closeDishModal}>
                <X size={20} color={colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionLabel}>Preferred choice</Text>
                <View style={styles.requiredBadge}>
                  <Text style={styles.requiredText}>Required</Text>
                </View>
              </View>

              {preferredChoices.map((choice) => (
                <TouchableOpacity
                  key={choice.id}
                  style={styles.optionRow}
                  onPress={() => setCustomization({ ...customization, preferredChoice: choice.id })}
                >
                  <View style={styles.optionLeft}>
                    <View style={[
                      styles.radioButton,
                      customization.preferredChoice === choice.id && styles.radioButtonSelected
                    ]}>
                      {customization.preferredChoice === choice.id && (
                        <View style={styles.radioButtonInner} />
                      )}
                    </View>
                    <Text style={styles.optionName}>{choice.name}</Text>
                  </View>
                  <Text style={styles.optionPrice}>GH₵{choice.price.toFixed(0)}</Text>
                </TouchableOpacity>
              ))}

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionLabel}>Packaging</Text>
              </View>
              <Text style={styles.sectionSubtext}>You may select one from these options</Text>

              {packagingOptions.map((pack) => (
                <TouchableOpacity
                  key={pack.id}
                  style={styles.optionRow}
                  onPress={() => setCustomization({ ...customization, packaging: pack.id })}
                >
                  <View style={styles.optionLeft}>
                    <View style={[
                      styles.checkbox,
                      customization.packaging === pack.id && styles.checkboxSelected
                    ]} />
                    <Text style={styles.optionName}>{pack.name}</Text>
                  </View>
                  {pack.price > 0 && (
                    <Text style={styles.optionPrice}>+GH₵{pack.price.toFixed(1)}</Text>
                  )}
                </TouchableOpacity>
              ))}

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionLabel}>Addons</Text>
              </View>

              {addonOptions.map((addon) => (
                <TouchableOpacity
                  key={addon.id}
                  style={styles.optionRow}
                  onPress={() => {
                    const isSelected = customization.addons.includes(addon.id);
                    setCustomization({
                      ...customization,
                      addons: isSelected
                        ? customization.addons.filter(id => id !== addon.id)
                        : [...customization.addons, addon.id]
                    });
                  }}
                >
                  <View style={styles.optionLeft}>
                    <View style={[
                      styles.checkbox,
                      customization.addons.includes(addon.id) && styles.checkboxSelected
                    ]} />
                    <Text style={styles.optionName}>{addon.name}</Text>
                  </View>
                  <Text style={styles.optionPrice}>+GH₵{addon.price.toFixed(1)}</Text>
                </TouchableOpacity>
              ))}

              <TextInput
                style={styles.noteInput}
                placeholder="Tap here to add a note to the vendor..."
                placeholderTextColor={colors.textSecondary}
                value={customization.note}
                onChangeText={(text) => setCustomization({ ...customization, note: text })}
                multiline
              />
            </ScrollView>

            <View style={styles.modalFooter}>
              <View style={styles.quantityControlsModal}>
                <TouchableOpacity
                  style={styles.quantityButtonModal}
                  onPress={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus size={20} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.quantityTextModal}>{quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButtonModal}
                  onPress={() => setQuantity(quantity + 1)}
                >
                  <Plus size={20} color={colors.text} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={[
                  styles.addButtonModal,
                  customization.preferredChoice && styles.addButtonModalActive
                ]}
                onPress={handleAddFromModal}
                disabled={!customization.preferredChoice}
              >
                <Text style={styles.addButtonModalText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Image source={{ uri: vendor.image }} style={styles.headerImage} />
          <View style={styles.headerOverlay} />
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <ArrowLeft size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.vendorInfo}>
          <Text style={styles.vendorName}>{vendor.name}</Text>
          <Text style={styles.vendorDescription}>{vendor.description}</Text>
          
          <View style={styles.vendorMeta}>
            <View style={styles.metaItem}>
              <Star size={16} color={colors.primary} fill={colors.primary} />
              <View>
                <Text style={styles.metaText}>{vendor.rating}</Text>
                <Text style={styles.metaSubtext}>Rating</Text>
              </View>
            </View>
            
            <View style={styles.metaItem}>
              <Clock size={16} color={colors.textSecondary} />
              <View>
                <Text style={styles.metaText}>{vendor.deliveryTime}</Text>
                <Text style={styles.metaSubtext}>Delivery</Text>
              </View>
            </View>
            
            <View style={styles.metaItem}>
              <Text style={styles.metaText}>GH₵{vendor.deliveryFee}</Text>
              <Text style={styles.metaSubtext}>Delivery Fee</Text>
            </View>
          </View>

          <View style={styles.cuisineContainer}>
            {vendor.cuisine.map((cuisine, index) => (
              <View key={index} style={styles.cuisineTag}>
                <Text style={styles.cuisineText}>{cuisine}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Menu</Text>
          <FlatList
            data={dishes}
            renderItem={renderDishItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>

      {basketItemCount > 0 && (
        <TouchableOpacity
          style={styles.floatingBasket}
          onPress={handleBasketPress}
          testID="floating-basket-button"
        >
          <View>
            <Text style={styles.basketText}>View Basket</Text>
            <Text style={styles.basketCount}>{basketItemCount} items</Text>
          </View>
          <Text style={styles.basketText}>→</Text>
        </TouchableOpacity>
      )}
      
      {currentVendorId && currentVendorId !== vendor.id && (
        <View style={styles.vendorWarning}>
          <Text style={styles.warningText}>
            You have items from another vendor in your basket. Complete that order first to add items from this vendor.
          </Text>
          <TouchableOpacity
            style={styles.viewBasketButton}
            onPress={handleBasketPress}
          >
            <Text style={styles.viewBasketButtonText}>View Basket</Text>
          </TouchableOpacity>
        </View>
      )}

      {renderModal()}
    </View>
  );
}