import { View, Text, StyleSheet, Image, Pressable, Animated,} from "react-native";
import { useEffect, useRef } from "react";
import { router } from "expo-router";

export default function LandingPage() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const waveAnim = useRef(new Animated.Value(0)).current;

  //buat animasi 
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();

   //animasi gelombang
    Animated.loop(
      Animated.sequence([
        Animated.timing(waveAnim, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }),
        Animated.timing(waveAnim, {
          toValue: 0,
          duration: 4000,
          useNativeDriver: true,
        }),
      ])).start();}, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.wave,
          {
            transform: [
              {
                translateX: waveAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-40, 40],
                }),
              },
            ],
          },
        ]}/>

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },]}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}/>

        <Text style={styles.title}>Selamat Datang!</Text>
        <Text style={styles.subtitle}>
          di Aplikasi perpustakaan modern
        </Text>

        <Pressable
          style={styles.primaryBtn}
          onPress={() => router.push("/login")}>
          <Text style={styles.primaryText}>Login</Text>
        </Pressable>
        <Pressable
          style={styles.secondaryBtn}
          onPress={() => router.push("/register")}>
          <Text style={styles.secondaryText}>Daftar</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6EBDD",
    justifyContent: "center",
    alignItems: "center",
  },

  wave: {
    position: "absolute",
    width: 900,
    height: 500,
    backgroundColor: "#FFFFFF",
    top: -140,
    borderBottomLeftRadius: 450,
    borderBottomRightRadius: 450,
  },

  content: {
    alignItems: "center",
  },

  logo: {
    width: 200,
    height: 160,
    resizeMode: "contain",
    marginBottom: 12,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#4B3F35",
  },

  subtitle: {
    fontSize: 14,
    color: "#7A6F68",
    marginBottom: 30,
  },

  primaryBtn: {
    width: 220,
    backgroundColor: "#4B3F35",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 12,
  },

  primaryText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  secondaryBtn: {
    width: 220,
    borderWidth: 1,
    borderColor: "#4B3F35",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
  },

  secondaryText: {
    color: "#4B3F35",
    fontSize: 16,
    fontWeight: "600",
  },
});
