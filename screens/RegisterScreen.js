import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// Get correct backend base URL
const BASE_URL =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:5000' // Android emulator
    : 'http://localhost:5000'; // iOS simulator

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    try {
      // Fixed: Added proper request body structure
      const response = await axios.post(`http://10.212.17.1:5000/api/auth/register`, {
        name,
        email,
        password
      });
      
      const { token } = response.data;
      await AsyncStorage.setItem('token', token);
      Alert.alert('Success', 'Registered successfully');
      navigation.replace('Login'); // Navigate to Login after successful registration
    } catch (err) {
      const msg = err.response?.data?.msg || 'Registration failed';
      Alert.alert('Error', msg);
      console.log('Register Error:', err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>REGISTER</Text>
      <Text style={styles.brand}>Healthcare</Text>

      <View style={styles.inputContainer}>
        <Ionicons name="person-outline" size={hp('3%')} color="#666" style={styles.icon} />
        <TextInput 
          style={styles.input} 
          placeholder="Full Name" 
          value={name} 
          onChangeText={setName}
          autoCapitalize="words"
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="mail-outline" size={hp('3%')} color="#666" style={styles.icon} />
        <TextInput 
          style={styles.input} 
          placeholder="Email Id" 
          value={email} 
          onChangeText={setEmail} 
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="lock-closed-outline" size={hp('3%')} color="#666" style={styles.icon} />
        <TextInput 
          style={styles.input} 
          placeholder="Password" 
          secureTextEntry 
          value={password} 
          onChangeText={setPassword}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>REGISTER</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        Already Have an Account?{' '}
        <Text style={styles.link} onPress={() => navigation.navigate('Login')}>Click here to login</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, paddingHorizontal: wp('8%'), justifyContent:'center', backgroundColor:'#fff' },
title: {
    fontSize: hp("2.6%"),
    textAlign: "center",
    marginBottom: hp("3%"),
    marginTop: hp("-5%"),
    fontWeight: "600",
    fontFamily: "Baloo Thambi 2",
  },
  brand: {
    fontSize: hp("4%"),
    textAlign: "center",
    marginBottom: hp("4%"),
    fontWeight: "700",
    fontFamily: "Baloo Thambi 2",
  },
  inputContainer: { flexDirection:'row', alignItems:'center', borderWidth:1, borderColor:'#ddd', borderRadius:8, paddingHorizontal: wp('3%'), backgroundColor:'#fafafa', marginBottom: hp('2%') },
  icon: { marginRight: wp('2%') },
  input: { flex:1, height: hp('6%'), fontSize: hp('2%') },
  button: { backgroundColor:'#5a91b8', paddingVertical: hp('1.8%'), borderRadius:8, alignItems:'center', marginBottom: hp('2%') },
  buttonText: { color:'#fff', fontWeight:'700', fontSize: hp('2%') },
  footerText: { textAlign:'center', fontSize: hp('1.7%') },
  link: { color:'#0b63d6', fontWeight:'700' }
});