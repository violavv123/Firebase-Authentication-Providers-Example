
import { View, TouchableOpacity, StyleSheet, Platform, Alert, Text } from "react-native";
import { auth } from "../firebaseConfig";
import { GithubAuthProvider, signInWithPopup } from "firebase/auth";
import * as WebBrowser from "expo-web-browser";
import { router } from "expo-router";

WebBrowser.maybeCompleteAuthSession();

export default function SignIn() {
  
  const handleWebSignIn = async () => {
    try {
      const provider = new GithubAuthProvider();
      const result = await signInWithPopup(auth, provider);
      Alert.alert("Success", `Signed in as ${result.user.displayName}`);
      router.push("/");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const handleMobileSignIn = async () => {
    try {
      const provider = new GithubAuthProvider();
      await auth.signInWithRedirect(provider);
      const result = await auth.getRedirectResult();
      if (result.user) {
        Alert.alert("Success", `Signed in as ${result.user.displayName}`);
        router.push("/");
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      {Platform.OS === "web" ? (
        <TouchableOpacity style={styles.btn}  onPress={handleWebSignIn}>
          <Text style={styles.text}>Sign In with GitHub</Text>
        </TouchableOpacity> 
      ) : (
        <TouchableOpacity style={styles.btn} onPress={handleMobileSignIn}>
          <Text style={styles.text}>Sign In with GitHub</Text>
        </TouchableOpacity> 
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    padding: 20 },
  btn: { 
    backgroundColor: "black", 
    paddingVertical: 12, 
    paddingHorizontal: 25, 
    borderRadius: 10, 
    alignItems: "center",},
  text: { 
    fontSize: 18, 
    fontWeight: 600,
    color: "white" },
});
