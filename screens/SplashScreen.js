import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace('ColorScreen'), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <Animatable.View animation="zoomIn" duration={1400} style={styles.circle}>
        <Text style={styles.text}>Healthcare</Text>
      </Animatable.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#fff' },
  circle: {
    width: wp('38%'), height: wp('38%'), borderRadius: wp('19%'), backgroundColor: '#5a91b8',
    justifyContent:'center', alignItems:'center'
  },
  text: { color:'#fff', fontSize: wp('5%'), fontWeight:'700' }
});
