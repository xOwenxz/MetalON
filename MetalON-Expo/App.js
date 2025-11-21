import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Ionicons} from '@expo/vector-icons';

import {AppProvider, useAppContext} from './src/context/AppContext';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import CatalogScreen from './src/screens/CatalogScreen';
import CartScreen from './src/screens/CartScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import AboutScreen from './src/screens/AboutScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const ShopTabs = () => (
  <Tab.Navigator
    screenOptions={({route}) => ({
      headerShown: false,
      tabBarActiveTintColor: '#0ea5e9',
      tabBarInactiveTintColor: '#94a3b8',
      tabBarStyle: {borderTopColor: '#e2e8f0'},
      tabBarIcon: ({color, size}) => {
        const icons = {
          Catálogo: 'home',
          Carrinho: 'cart',
          Perfil: 'person',
        };
        return <Ionicons name={icons[route.name]} color={color} size={size} />;
      },
    })}>
    <Tab.Screen name="Catálogo" component={CatalogScreen} />
    <Tab.Screen name="Carrinho" component={CartScreen} />
    <Tab.Screen name="Perfil" component={ProfileScreen} />
  </Tab.Navigator>
);

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#fff',
  },
};

const RootNavigator = () => {
  const {user, isReady} = useAppContext();

  if (!isReady) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#0ea5e9" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator>
        {user ? (
          <>
            <Stack.Screen
              name="Principal"
              component={ShopTabs}
              options={{headerShown: false}}
            />
            <Stack.Screen name="Configurações" component={SettingsScreen} />
            <Stack.Screen name="Sobre" component={AboutScreen} />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="Registrar"
              component={RegisterScreen}
              options={{title: 'Crie sua conta'}}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const App = () => (
  <AppProvider>
    <RootNavigator />
  </AppProvider>
);

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App;
