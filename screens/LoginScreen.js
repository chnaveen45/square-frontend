// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   Platform,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import axios from "axios";
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from "react-native-responsive-screen";

// const BASE_URL =
//   Platform.OS === "android" ? "http://10.0.2.2:5000" : "http://localhost:5000";

// export default function LoginScreen({ navigation }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async () => {
//     if (!email || !password) {
//       Alert.alert("Error", "Please enter email & password");
//       return;
//     }

//     try {
//       const response = await axios.post(
//         `http://10.212.17.1:5000/api/auth/login`,
//         {
//           email,
//           password,
//         }
//       );

//       const { token } = response.data;
//       console.log("Token received:", token);

//       await AsyncStorage.setItem("token", token);

//       // Optional: verify token with /me before navigating
//       const verifyRes = await axios.get(
//         `http://10.212.17.1:5000/api/protected/me`,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       console.log("Verification:", verifyRes.data);
//       navigation.replace("LogoSplash");
//     } catch (err) {
//       const msg = err.response?.data?.msg || "Login failed";
//       Alert.alert("Error", msg);
//       console.log("Login Error:", err.response?.data || err.message);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>LOGIN</Text>
//       <Text style={styles.brand}>Healthcare</Text>

//       <View style={styles.inputContainer}>
//         <Ionicons
//           name="mail-outline"
//           size={hp("3%")}
//           color="#666"
//           style={styles.icon}
//         />
//         <TextInput
//           style={styles.input}
//           placeholder="Email Id"
//           value={email}
//           onChangeText={setEmail}
//           keyboardType="email-address"
//           autoCapitalize="none"
//         />
//       </View>

//       <View style={styles.inputContainer}>
//         <Ionicons
//           name="lock-closed-outline"
//           size={hp("3%")}
//           color="#666"
//           style={styles.icon}
//         />
//         <TextInput
//           style={styles.input}
//           placeholder="Password"
//           secureTextEntry
//           value={password}
//           onChangeText={setPassword}
//         />
//       </View>
     

//       <TouchableOpacity onPress={() => navigation.navigate("Register")}>
//         <Text style={styles.forgotPassword}>Forgot Password !</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={styles.button} onPress={handleLogin}>
//         <Text style={styles.buttonText}>LOGIN</Text>
//       </TouchableOpacity>

//       <Text style={styles.footerText}>
//         Don't Have an Account?{" "}
//         <Text
//           style={styles.link}
//           onPress={() => navigation.navigate("Register")}
//         >
//           Click here to register
//         </Text>
//       </Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingHorizontal: wp("8%"),
//     justifyContent: "center",
//     backgroundColor: "#fff",
//   },
//   title: {
//     fontSize: hp("2.6%"),
//     textAlign: "center",
//     marginBottom: hp("3%"),
//     marginTop: hp("-5%"),
//     fontWeight: "600",
//     fontFamily: "Baloo Thambi 2",
//   },
//   brand: {
//     fontSize: hp("4%"),
//     textAlign: "center",
//     marginBottom: hp("4%"),
//     fontWeight: "700",
//     fontFamily: "Baloo Thambi 2",
//   },
//   inputContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "#ddd",
//     borderRadius: 8,
//     paddingHorizontal: wp("3%"),
//     backgroundColor: "#fafafa",
//     marginBottom: hp("2%"),
//   },
//   icon: { marginRight: wp("2%") },
//   forgotPassword: {
//     color: "#0b63d6",
//     fontWeight: "500",
//     textAlign: "right",
//     marginBottom: hp("2%"),
//     fontSize: hp("1.8%"),
//   },

//   input: { flex: 1, height: hp("6%"), fontSize: hp("2%") },
//   button: {
//     backgroundColor: "#5a91b8",
//     paddingVertical: hp("1.8%"),
//     borderRadius: 8,
//     alignItems: "center",
//     marginBottom: hp("2%"),
//   },
//   buttonText: { color: "#fff", fontWeight: "700", fontSize: hp("2%") },
//   footerText: { textAlign: "center", fontSize: hp("1.7%") },
//   link: { color: "#0b63d6", fontWeight: "700" },
// });




import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const BASE_URL =
  Platform.OS === "android" ? "http://10.0.2.2:5000" : "http://localhost:5000";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email & password");
      return;
    }

    try {
      const response = await axios.post(
        `http://10.212.17.1:5000/api/auth/login`,
        { email, password }
      );

      const { token } = response.data;
      console.log("Token received:", token);

      await AsyncStorage.setItem("token", token);

      const verifyRes = await axios.get(
        `http://10.212.17.1:5000/api/protected/me`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("Verification:", verifyRes.data);
      navigation.replace("LogoSplash");
    } catch (err) {
      const msg = err.response?.data?.msg || "Login failed";
      Alert.alert("Error", msg);
      console.log("Login Error:", err.response?.data || err.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.container}>
            <Text style={styles.title}>LOGIN</Text>
            <Text style={styles.brand}>Healthcare</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="mail-outline"
                size={hp("3%")}
                color="#666"
                style={styles.icon}
              />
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
              <Ionicons
                name="lock-closed-outline"
                size={hp("3%")}
                color="#666"
                style={styles.icon}
              />
              <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <TouchableOpacity onPress={() => navigation.navigate("Register")}>
              <Text style={styles.forgotPassword}>Forgot Password !</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>LOGIN</Text>
            </TouchableOpacity>

            <Text style={styles.footerText}>
              Don't Have an Account?{" "}
              <Text
                style={styles.link}
                onPress={() => navigation.navigate("Register")}
              >
                Click here to register
              </Text>
            </Text>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp("8%"),
    justifyContent: "center",
    backgroundColor: "#fff",
  },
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
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: wp("3%"),
    backgroundColor: "#fafafa",
    marginBottom: hp("2%"),
  },
  icon: { marginRight: wp("2%") },
  forgotPassword: {
    color: "#0b63d6",
    fontWeight: "500",
    textAlign: "right",
    marginBottom: hp("2%"),
    fontSize: hp("1.8%"),
  },
  input: { flex: 1, height: hp("6%"), fontSize: hp("2%") },
  button: {
    backgroundColor: "#5a91b8",
    paddingVertical: hp("1.8%"),
    borderRadius: 8,
    alignItems: "center",
    marginBottom: hp("2%"),
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: hp("2%") },
  footerText: { textAlign: "center", fontSize: hp("1.7%") },
  link: { color: "#0b63d6", fontWeight: "700" },
});
