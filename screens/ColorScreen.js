import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';

export default function ColorScreen({ navigation }) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace('Login'), 1200);
    return () => clearTimeout(t);
  }, []);

  return <View style={styles.container} />;
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor: '#5a91b8' }
});
