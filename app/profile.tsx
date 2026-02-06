import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function ProfilePage() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#333" />
        </Pressable>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>
      <View style={styles.profileCard}>
        <Image
          source={{
            uri: "https://i.pinimg.com/736x/5f/b3/20/5fb320adf4f0dff66a98b9019fcb61c1.jpg",
          }}
          style={styles.avatar}/>
        <Text style={styles.name}>Prisa Setyani</Text>
        <Text style={styles.email}>prisa@gmail.com</Text>

        <Pressable style={styles.editBtn}>
          <Text style={styles.editText}>Edit Profile</Text>
        </Pressable>
      </View>

      <View style={styles.menu}>
        <MenuItem
          icon="language-outline"
          title="Language"
          onPress={() => console.log("Language")}/>
        <MenuItem
          icon="lock-closed-outline"
          title="Change Password"
          onPress={() => console.log("Change Password")}/>
        <MenuItem
          icon="log-out-outline"
          title="Logout"
          danger
          onPress={() => router.push("/login")}/>
      </View>
    </ScrollView>
  );
}

function MenuItem({
  icon,
  title,
  onPress,
  danger = false,
}: {
  icon: any;
  title: string;
  onPress: () => void;
  danger?: boolean;
}) {
  return (
    <Pressable style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuLeft}>
        <Ionicons
          name={icon}
          size={20}
          color={danger ? "#E53935" : "#333"}
        />
        <Text
          style={[
            styles.menuText,
            danger && { color: "#E53935" },
          ]}
        >
          {title}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#999" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F6F6",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    paddingTop: 40,
  },

  backBtn: {
    marginRight: 10,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },

  profileCard: {
    backgroundColor: "#FFF",
    marginHorizontal: 20,
    borderRadius: 20,
    alignItems: "center",
    padding: 20,
    marginBottom: 20,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 12,
  },

  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },

  email: {
    fontSize: 13,
    color: "#888",
    marginTop: 4,
    marginBottom: 14,
  },

  editBtn: {
    backgroundColor: "#FF8A00",
    paddingHorizontal: 26,
    paddingVertical: 10,
    borderRadius: 20,
  },

  editText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 14,
  },

  menu: {
    marginHorizontal: 20,
  },

  menuItem: {
    backgroundColor: "#FFF",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  menuText: {
    marginLeft: 12,
    fontSize: 15,
    color: "#333",
  },
});
