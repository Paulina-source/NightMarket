import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search, Star, Clock, Plus } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useUser } from '@/contexts/UserContext';
import { useBasket } from '@/contexts/BasketContext';
import { vendors, getAffordableDishes, getPopularDishes } from '@/data/mockData';

export default function HomeScreen() {
  const { colors } = useTheme();
  const { user } = useUser();
  const { addToBasket, basketItemCount, canAddFromVendor } = useBasket();
  const insets = useSafeAreaInsets();

  const popularDishes = getPopularDishes();
  const affordableDishes = getAffordableDishes(20);
  const trendingVendors = vendors.filter(v => v.isPopular);

  const handleVendorPress = (vendorId: string) => {
    router.push(`/vendor/${vendorId}` as any);
  };

  const handleAddToBasket = async (dish: any) => {
    const result = await addToBasket(dish);
    if (!result.success && result.message) {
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

  const handleBasketPress = () => {
    router.push('/(tabs)/basket' as any);
  };

  const renderVendorCard = ({ item: vendor }: { item: any }) => (
    <TouchableOpacity
      style={styles.vendorCard}
      onPress={() => handleVendorPress(vendor.id)}
      testID={`vendor-${vendor.id}`}
    >
      <Image source={{ uri: vendor.image }} style={styles.vendorImage} />
      <View style={styles.vendorInfo}>
        <Text style={styles.vendorName}>{vendor.name}</Text>
        <Text style={styles.vendorDescription} numberOfLines={2}>
          {vendor.description}
        </Text>
        <View style={styles.vendorMeta}>
          <View style={styles.ratingContainer}>
            <Star size={14} color={colors.primary} fill={colors.primary} />
            <Text style={styles.rating}>{vendor.rating}</Text>
          </View>
          <View style={styles.deliveryInfo}>
            <Clock size={14} color={colors.textSecondary} />
            <Text style={styles.deliveryTime}>{vendor.deliveryTime}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderDishCard = ({ item: dish }: { item: any }) => (
    <View style={styles.dishCard}>
      <Image source={{ uri: dish.image }} style={styles.dishImage} />
      <View style={styles.dishInfo}>
        <Text style={styles.dishName} numberOfLines={2}>
          {dish.name}
        </Text>
        <Text style={styles.dishDescription} numberOfLines={2}>
          {dish.description}
        </Text>
        <View style={styles.dishFooter}>
          <Text style={styles.dishPrice}>GH₵{dish.price.toFixed(2)}</Text>
          <TouchableOpacity
            style={[
              styles.addButton,
              !canAddFromVendor(dish.vendorId) && styles.disabledButton
            ]}
            onPress={() => handleAddToBasket(dish)}
            disabled={!canAddFromVendor(dish.vendorId)}
            testID={`add-dish-${dish.id}`}
          >
            <Plus size={16} color={!canAddFromVendor(dish.vendorId) ? colors.textSecondary : "#FFFFFF"} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      paddingTop: Math.max(16, insets.top + 16),
    },
    header: {
      paddingHorizontal: 16,
      marginBottom: 24,
    },
    greeting: {
      fontSize: 24,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginBottom: 4,
    },
    subGreeting: {
      fontSize: 16,
      color: colors.textSecondary,
      marginBottom: 16,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 12,
      borderWidth: 1,
      borderColor: colors.border,
    },
    searchText: {
      flex: 1,
      marginLeft: 12,
      fontSize: 16,
      color: colors.textSecondary,
    },
    section: {
      marginBottom: 24,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold' as const,
      color: colors.text,
    },
    seeAllButton: {
      paddingVertical: 4,
      paddingHorizontal: 8,
    },
    seeAllText: {
      fontSize: 14,
      color: colors.primary,
      fontWeight: '600' as const,
    },
    vendorCard: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      marginHorizontal: 16,
      marginBottom: 16,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
      overflow: 'hidden',
    },
    vendorImage: {
      width: '100%',
      height: 160,
    },
    vendorInfo: {
      padding: 16,
    },
    vendorName: {
      fontSize: 18,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginBottom: 4,
    },
    vendorDescription: {
      fontSize: 14,
      color: colors.textSecondary,
      lineHeight: 20,
      marginBottom: 12,
    },
    vendorMeta: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    rating: {
      fontSize: 14,
      fontWeight: '600' as const,
      color: colors.text,
    },
    deliveryInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    deliveryTime: {
      fontSize: 14,
      color: colors.textSecondary,
    },
    dishCard: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      marginRight: 16,
      width: 200,
      shadowColor: colors.text,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
      overflow: 'hidden',
    },
    dishImage: {
      width: '100%',
      height: 120,
    },
    dishInfo: {
      padding: 12,
    },
    dishName: {
      fontSize: 16,
      fontWeight: 'bold' as const,
      color: colors.text,
      marginBottom: 4,
    },
    dishDescription: {
      fontSize: 12,
      color: colors.textSecondary,
      lineHeight: 16,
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
      borderRadius: 16,
      width: 32,
      height: 32,
      justifyContent: 'center',
      alignItems: 'center',
    },
    disabledButton: {
      backgroundColor: colors.border,
      opacity: 0.5,
    },
    floatingBasket: {
      position: 'absolute',
      bottom: 90,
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
  });

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>
            Hello, {user?.fullName.split(' ')[0] || 'Friend'}! 👋
          </Text>
          <Text style={styles.subGreeting}>
            What delicious food are you craving today?
          </Text>
          
          <TouchableOpacity style={styles.searchContainer}>
            <Search size={20} color={colors.textSecondary} />
            <Text style={styles.searchText}>Search for food, vendors...</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Trending Vendors</Text>
            <TouchableOpacity style={styles.seeAllButton}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {trendingVendors.map((vendor) => (
            <View key={vendor.id}>
              {renderVendorCard({ item: vendor })}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Dishes</Text>
            <TouchableOpacity style={styles.seeAllButton}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={popularDishes}
            renderItem={renderDishCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 16 }}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Meals Under GH₵20</Text>
            <TouchableOpacity style={styles.seeAllButton}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={affordableDishes}
            renderItem={renderDishCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 16 }}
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
            <Text style={styles.basketText}>Checkout</Text>
            <Text style={styles.basketCount}>{basketItemCount} items</Text>
          </View>
          <Text style={styles.basketText}>→</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}