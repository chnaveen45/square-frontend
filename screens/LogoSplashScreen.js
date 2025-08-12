import React, { useEffect } from 'react';
import { View, StyleSheet, Image, Animated, Easing } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const LogoSplashScreen = () => {
  const navigation = useNavigation();
  const scaleValue = new Animated.Value(0);

  useEffect(() => {
    // Animation
    Animated.spring(scaleValue, {
      toValue: 1,
      friction: 4,
      tension: 80,
      useNativeDriver: true,
    }).start();

    // Navigate after 2 seconds
    const timer = setTimeout(() => {
      navigation.replace('Home'); // Replace so user can't go back to splash
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
        <Image
          source={require('../assets/logo.png')} // put your logo here
          style={styles.logo}
        />
      </Animated.View>
    </View>
  );
};

export default LogoSplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
});
