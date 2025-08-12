import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import SplashScreen from './screens/SplashScreen';
import ColorScreen from './screens/ColorScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import LogoSplashScreen from './screens/LogoSplashScreen';
const Stack = createStackNavigator();

export default function App() {
  const [loadingInitial, setLoadingInitial] = useState(true);

  useEffect(() => {
    // Optionally check token and auto-login (not redirecting here because splash handles flow)
    const check = async () => {
      // you could validate token with backend /api/protected/me if you want
      setLoadingInitial(false);
    }
    check();
  }, []);

  if (loadingInitial) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="ColorScreen" component={ColorScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="LogoSplash" component={LogoSplashScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
