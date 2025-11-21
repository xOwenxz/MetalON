import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppContext = createContext();

const STORAGE_KEYS = {
  user: '@metalOn:user',
  cart: '@metalOn:cart',
};

export const AppProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const loadPersistedState = async () => {
      try {
        const [savedUser, savedCart] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.user),
          AsyncStorage.getItem(STORAGE_KEYS.cart),
        ]);

        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }

        if (savedCart) {
          setCart(JSON.parse(savedCart));
        }
      } catch (error) {
        console.warn('Falha ao carregar dados locais', error);
      } finally {
        setIsReady(true);
      }
    };

    loadPersistedState();
  }, []);

  useEffect(() => {
    if (!isReady) return;
    if (user) {
      AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } else {
      AsyncStorage.removeItem(STORAGE_KEYS.user);
    }
  }, [user, isReady]);

  useEffect(() => {
    if (!isReady) return;
    AsyncStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart, isReady]);

  const login = profile => setUser(profile);

  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const addToCart = product => {
    setCart(current => {
      const exists = current.find(item => item.id === product.id);
      if (exists) {
        return current.map(item =>
          item.id === product.id
            ? {...item, quantity: item.quantity + 1}
            : item,
        );
      }

      return [...current, {...product, quantity: 1}];
    });
  };

  const updateQuantity = (productId, delta) => {
    setCart(current =>
      current
        .map(item =>
          item.id === productId
            ? {...item, quantity: Math.max(0, item.quantity + delta)}
            : item,
        )
        .filter(item => item.quantity > 0),
    );
  };

  const removeFromCart = productId => {
    setCart(current => current.filter(item => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  const cartTotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.preco * item.quantity, 0),
    [cart],
  );

  const value = useMemo(
    () => ({
      user,
      cart,
      cartTotal,
      isReady,
      login,
      logout,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [user, cart, cartTotal, isReady],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext deve ser usado dentro de AppProvider');
  }
  return context;
};

