import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect, useCallback, useMemo } from 'react';

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  vendorId: string;
  isPopular?: boolean;
}

export interface BasketItem {
  dish: Dish;
  quantity: number;
  specialInstructions?: string;
}

export interface Order {
  id: string;
  items: BasketItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  createdAt: string;
  vendorName: string;
  deliveryAddress?: string;
}

export const [BasketProvider, useBasket] = createContextHook(() => {
  const [basketItems, setBasketItems] = useState<BasketItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadBasketAndOrders();
  }, []);

  const loadBasketAndOrders = async () => {
    try {
      const [savedBasket, savedOrders] = await Promise.all([
        AsyncStorage.getItem('basket'),
        AsyncStorage.getItem('orders')
      ]);
      
      if (savedBasket) {
        setBasketItems(JSON.parse(savedBasket));
      }
      
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
    } catch (error) {
      console.log('Error loading basket and orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addToBasket = useCallback(async (dish: Dish, quantity: number = 1): Promise<{ success: boolean; message?: string }> => {
    return new Promise((resolve) => {
      setBasketItems(prevItems => {
        // Check if basket has items from a different vendor
        if (prevItems.length > 0) {
          const currentVendorId = prevItems[0].dish.vendorId;
          if (dish.vendorId !== currentVendorId) {
            resolve({ 
              success: false, 
              message: 'You can only order from one vendor at a time. Please checkout your current order first.' 
            });
            return prevItems;
          }
        }

        const existingItem = prevItems.find(item => item.dish.id === dish.id);
        
        let newItems: BasketItem[];
        if (existingItem) {
          newItems = prevItems.map(item =>
            item.dish.id === dish.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          newItems = [...prevItems, { dish, quantity }];
        }
        
        AsyncStorage.setItem('basket', JSON.stringify(newItems)).catch(error =>
          console.log('Error saving basket:', error)
        );
        
        resolve({ success: true });
        return newItems;
      });
    });
  }, []);

  const updateBasketItem = useCallback(async (dishId: string, quantity: number) => {
    setBasketItems(prevItems => {
      const newItems = quantity > 0
        ? prevItems.map(item =>
            item.dish.id === dishId ? { ...item, quantity } : item
          )
        : prevItems.filter(item => item.dish.id !== dishId);
      
      AsyncStorage.setItem('basket', JSON.stringify(newItems)).catch(error =>
        console.log('Error saving basket:', error)
      );
      
      return newItems;
    });
  }, []);

  const removeFromBasket = useCallback(async (dishId: string) => {
    setBasketItems(prevItems => {
      const newItems = prevItems.filter(item => item.dish.id !== dishId);
      
      AsyncStorage.setItem('basket', JSON.stringify(newItems)).catch(error =>
        console.log('Error saving basket:', error)
      );
      
      return newItems;
    });
  }, []);

  const clearBasket = useCallback(async () => {
    setBasketItems([]);
    try {
      await AsyncStorage.removeItem('basket');
    } catch (error) {
      console.log('Error clearing basket:', error);
    }
  }, []);

  const basketTotal = useMemo(() => {
    return basketItems.reduce((total, item) => total + (item.dish.price * item.quantity), 0);
  }, [basketItems]);

  const createOrder = useCallback(async (vendorName: string): Promise<Order> => {
    const order: Order = {
      id: `order_${Date.now()}`,
      items: [...basketItems],
      total: basketTotal,
      status: 'pending',
      createdAt: new Date().toISOString(),
      vendorName,
    };

    const newOrders = [order, ...orders];
    setOrders(newOrders);
    await clearBasket();
    
    try {
      await AsyncStorage.setItem('orders', JSON.stringify(newOrders));
    } catch (error) {
      console.log('Error saving order:', error);
    }

    return order;
  }, [basketItems, orders, basketTotal, clearBasket]);

  const reorderItems = useCallback(async (order: Order) => {
    for (const item of order.items) {
      await addToBasket(item.dish, item.quantity);
    }
  }, [addToBasket]);

  const basketItemCount = useMemo(() => {
    return basketItems.reduce((count, item) => count + item.quantity, 0);
  }, [basketItems]);

  const currentVendorId = useMemo(() => {
    return basketItems.length > 0 ? basketItems[0].dish.vendorId : null;
  }, [basketItems]);

  const canAddFromVendor = useCallback((vendorId: string) => {
    return basketItems.length === 0 || currentVendorId === vendorId;
  }, [basketItems.length, currentVendorId]);

  return useMemo(() => ({
    basketItems,
    orders,
    isLoading,
    basketTotal,
    basketItemCount,
    currentVendorId,
    canAddFromVendor,
    addToBasket,
    updateBasketItem,
    removeFromBasket,
    clearBasket,
    createOrder,
    reorderItems,
  }), [
    basketItems,
    orders,
    isLoading,
    basketTotal,
    basketItemCount,
    currentVendorId,
    canAddFromVendor,
    addToBasket,
    updateBasketItem,
    removeFromBasket,
    clearBasket,
    createOrder,
    reorderItems,
  ]);
});