import * as ImagePicker from "expo-image-picker";
import * as MediaLibrary from "expo-media-library";
import React, { useState } from "react";
import {
  Alert,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Index() {
  const [photos, setPhotos] = useState<string[]>([]);

  // Fungsi untuk menampilkan alert
  const showAlert = () => {
    Alert.alert("Primakara Luar Biasa");
  };

  // Fungsi untuk memilih gambar dari galeri menggunakan Image Picker
  const pickImageFromGallery = async () => {
    try {
      // Meminta permission
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("Permission Denied", "Akses ke galeri foto ditolak");
        return;
      }

      // Membuka image picker
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: true,
        quality: 1,
      });

      if (!result.canceled && result.assets) {
        const newPhotos = result.assets.map((asset) => asset.uri);
        setPhotos((prevPhotos) => [...prevPhotos, ...newPhotos]);
      }
    } catch (error) {
      console.log("Gagal memilih foto:", error);
      Alert.alert("Error", "Gagal memilih foto dari galeri");
    }
  };

  // Fungsi untuk mengambil foto dari kamera
  const takePhotoFromCamera = async () => {
    try {
      // Meminta permission
      const { status } = await ImagePicker.requestCameraPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("Permission Denied", "Akses ke kamera ditolak");
        return;
      }

      // Membuka kamera
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });

      if (!result.canceled && result.assets) {
        const newPhoto = result.assets[0].uri;
        setPhotos((prevPhotos) => [...prevPhotos, newPhoto]);
      }
    } catch (error) {
      console.log("Gagal mengambil foto:", error);
      Alert.alert("Error", "Gagal mengambil foto dari kamera");
    }
  };

  // Fungsi untuk mengambil 10 foto otomatis dari galeri (seperti sebelumnya)
  const loadPhotos = async () => {
    try {
      // Meminta permission untuk akses media
      const { status } = await MediaLibrary.requestPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("Permission Denied", "Akses ke galeri foto ditolak");
        return;
      }

      // Mengambil 10 foto dari galeri
      const media = await MediaLibrary.getAssetsAsync({
        first: 10,
        mediaType: "photo",
      });

      setPhotos(media.assets.map((asset) => asset.uri));
    } catch (error) {
      console.log("Gagal mengambil foto:", error);
      Alert.alert("Error", "Gagal mengambil foto dari galeri");
    }
  };

  // Fungsi untuk menghapus semua foto
  const clearPhotos = () => {
    setPhotos([]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        Tugas React Native - Image Picker & Gallery
      </Text>

      <Button title="Tampilkan Alert" onPress={showAlert} />

      <View style={{ marginVertical: 10 }} />

      <Button
        title="📷 Ambil Foto dari Kamera"
        onPress={takePhotoFromCamera}
        color="#FF6B6B"
      />

      <View style={{ marginVertical: 5 }} />

      <Button
        title="🖼️ Pilih Gambar dari Galeri"
        onPress={pickImageFromGallery}
        color="#4ECDC4"
      />

      <View style={{ marginVertical: 5 }} />

      <Button
        title="📱 Ambil 10 Gambar Otomatis"
        onPress={loadPhotos}
        color="#45B7D1"
      />

      <View style={{ marginVertical: 5 }} />

      <Button
        title="🗑️ Hapus Semua Foto"
        onPress={clearPhotos}
        color="#FFA07A"
      />

      {photos.length > 0 && (
        <View style={styles.gallery}>
          <Text style={styles.galleryTitle}>
            📸 Total Foto: {photos.length}
          </Text>
          {photos.map((uri, index) => (
            <Image key={index} source={{ uri }} style={styles.image} />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "bold",
  },
  gallery: {
    marginTop: 20,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  galleryTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#333",
    width: "100%",
  },
  image: {
    width: 100,
    height: 100,
    margin: 5,
    borderRadius: 10,
  },
});
