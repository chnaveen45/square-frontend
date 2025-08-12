// import React, { useEffect, useState } from 'react';
// import { View, Text } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';

// export default function Home() {
//   const [userId, setUserId] = useState('');

//   useEffect(() => {
//     const fetchUser = async () => {
//       const token = await AsyncStorage.getItem('token');
//       if (!token) return;

//       try {
//         const res = await axios.get('http://10.212.17.1:5000/api/protected/me', {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         setUserId(res.data.userId);
//       } catch (err) {
//         console.log('Auth check failed:', err.response?.data || err.message);
//       }
//     };
//     fetchUser();
//   }, []);

//   return (
//     <View>
//       <Text>Welcome User: {userId}</Text>
//     </View>
//   );
// }
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const HomePage = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Welcome to My App</Text>
      <Text style={styles.subText}>This is your home screen</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Go to Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Settings</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginVertical: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});