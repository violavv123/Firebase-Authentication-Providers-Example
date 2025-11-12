import { View, Text ,TouchableOpacity, StyleSheet } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from './firebaseConfig';
import { router } from 'expo-router';

export default function Home() {
  const handleLogout = async () => {
    await signOut(auth);
    router.push('/signIn');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btn} title="Log Out" onPress={handleLogout}>
        <Text style={styles.text}>You are successfully logged in!</Text>
        </TouchableOpacity> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center'},
  text: { 
    fontSize: 18, 
    fontWeight: 600,
    color: "white" },
  btn: { 
    backgroundColor: "black", 
    paddingVertical: 12, 
    paddingHorizontal: 25, 
    borderRadius: 10, 
    alignItems: "center",},
});
