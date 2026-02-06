import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
  TextInput,
} from "react-native";
import { useState } from "react";
import { router } from "expo-router";

type Book = {
  id: number;
  title: string;
  image: string;
};

const books: Book[] = [
  {
    id: 1,
    title: "The School for WhatNots",
    image:
      "https://i.pinimg.com/1200x/92/18/b4/9218b43eed1d97cbd35f53c40e96a6e7.jpg",
  },
  {
    id: 2,
    title: "Together one more",
    image:
      "https://i.pinimg.com/736x/45/79/9d/45799d29aa7e8260aebaf5f73c2cf940.jpg",
  },
  {
    id: 3,
    title: "Rindu yang tak pernah Sirna",
    image:
      "https://i.pinimg.com/736x/66/4a/e0/664ae0199ac12d5b1e492de0956ab65e.jpg",
  },
];

export default function HomePage() {
  const [search, setSearch] = useState("");

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.title}>Discover Books</Text>
            <Text style={styles.subtitle}>Find your next favorite</Text>
          </View>
          <Pressable onPress={() => router.push("/profile")}>
            <Image
              source={{
                uri: "https://i.pinimg.com/736x/5f/b3/20/5fb320adf4f0dff66a98b9019fcb61c1.jpg",
              }}
              style={styles.profile}
            />
          </Pressable>
        </View>
        <TextInput
          placeholder="Search books..."
          value={search}
          onChangeText={setSearch}
          style={styles.search}/>
        {search.length > 0 && (
          <View style={styles.searchResult}>
            {filteredBooks.length > 0 ? (
              filteredBooks.map((item) => (
                <Pressable key={item.id} style={styles.searchItem}>
                  <Image
                    source={{ uri: item.image }}
                    style={styles.searchImg}
                  />
                  <Text style={styles.searchText}>{item.title}</Text>
                </Pressable>
              ))
            ) : (
              <Text style={styles.notFound}>Book not found</Text>
            )}
          </View>
        )}
      </View>
      <BookSection title="Popular Books" data={books} />
      <BookSection title="New Release" data={books} />
      <BookSection title="Recommended" data={books} />
    </ScrollView>
  );
}
function BookSection({
  title,
  data,
}: {
  title: string;
  data: Book[];
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {data.map((item) => (
          <Pressable key={item.id} style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.cover} />
            <Text numberOfLines={2} style={styles.bookTitle}>
              {item.title}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFE9E3",
  },

  header: {
    padding: 20,
    paddingTop: 40,
  },

  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#4B3F35",
  },

  subtitle: {
    fontSize: 14,
    color: "#7A6F68",
    marginTop: 4,
  },

  profile: {
    width: 45,
    height: 45,
    borderRadius: 25,
  },

  search: {
    marginTop: 16,
    backgroundColor: "#FFF",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
  },

  searchResult: {
    backgroundColor: "#FFF",
    marginTop: 8,
    borderRadius: 14,
    padding: 10,
  },

  searchItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  searchImg: {
    width: 40,
    height: 60,
    borderRadius: 6,
    marginRight: 10,
  },

  searchText: {
    fontSize: 14,
    color: "#4B3F35",
  },

  notFound: {
    textAlign: "center",
    color: "#7A6F68",
    fontSize: 13,
  },

  section: {
    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#4B3F35",
    marginLeft: 20,
    marginBottom: 10,
  },

  card: {
    width: 120,
    marginLeft: 20,
  },

  cover: {
    width: 120,
    height: 180,
    borderRadius: 12,
    marginBottom: 6,
  },

  bookTitle: {
    fontSize: 13,
    color: "#4B3F35",
  },
});
