import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, Image, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function AddScreen() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [imageLink, setImageLink] = useState('');
  const router = useRouter();

  const handleSave = async () => {
    if (!name || !price || !imageLink) {
      Alert.alert('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }

    try {
      const newItem = { id: Date.now(), name, price, imageLink };
      const existingData = await AsyncStorage.getItem('food_menu');
      const menu = existingData ? JSON.parse(existingData) : [];

      menu.push(newItem);
      await AsyncStorage.setItem('food_menu', JSON.stringify(menu));

      Alert.alert('สำเร็จ', 'เพิ่มเมนูเรียบร้อยแล้ว');
      router.back();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.title}>เพิ่มเมนูอาหารใหม่</Text>
          <Text style={styles.subtitle}>กรอกข้อมูลอาหารที่คุณต้องการเพิ่มลงในรายการ</Text>
        </View>

       

        {/* Input Groups */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>ชื่ออาหาร</Text>
          <View style={styles.inputWrapper}>
            <Ionicons name="fast-food-outline" size={20} color="#3498db" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              value={name} 
              onChangeText={setName} 
              placeholder="ชื่ออาหาร"
              placeholderTextColor="#abb2b9"
            />
          </View>

          <Text style={styles.label}>ราคา (บาท)</Text>
          <View style={styles.inputWrapper}>
            <Ionicons name="pricetag-outline" size={20} color="#27ae60" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              value={price} 
              onChangeText={setPrice} 
              keyboardType="numeric" 
              placeholder="0.00"
              placeholderTextColor="#abb2b9"
            />
          </View>

          <Text style={styles.label}>ลิงก์รูปภาพ (URL)</Text>
          <View style={styles.inputWrapper}>
            <Ionicons name="link-outline" size={20} color="#e67e22" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              value={imageLink} 
              onChangeText={setImageLink} 
              placeholder="https://example.com/image.jpg"
              placeholderTextColor="#abb2b9"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={handleSave} activeOpacity={0.8}>
            <Ionicons name="checkmark-circle" size={22} color="#fff" />
            <Text style={styles.buttonText}> บันทึกเมนูนี้</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => router.replace('/')}
            activeOpacity={0.6}
          >
            <Ionicons name="arrow-back-circle-outline" size={22} color="#34495e" />
            <Text style={styles.backButtonText}> กลับหน้าหลัก</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', padding: 20 },
  headerSection: { marginBottom: 20, marginTop: 10 },
  title: { fontSize: 26, fontWeight: '800', color: '#2c3e50' },
  subtitle: { fontSize: 14, color: '#7f8c8d', marginTop: 5 },
  
  // สไตล์สำหรับ Preview รูปภาพ
  previewContainer: {
    width: '100%',
    height: 180,
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 25,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#eee',
    elevation: 2,
  },
  previewImage: { width: '100%', height: '100%' },
  placeholderImage: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fdfefe' },
  
  inputGroup: { marginBottom: 20 },
  label: { fontWeight: '700', marginBottom: 8, fontSize: 15, color: '#34495e', marginLeft: 5 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#f2f2f2',
    borderRadius: 12,
    marginBottom: 15,
    paddingHorizontal: 12,
  },
  inputIcon: { marginRight: 10 },
  input: { 
    flex: 1,
    paddingVertical: 12, 
    fontSize: 16,
    color: '#2c3e50',
  },
  
  buttonContainer: { marginTop: 5 },
  button: { 
    backgroundColor: '#3498db', 
    padding: 16, 
    borderRadius: 15, 
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    elevation: 4,
  },
  buttonText: { color: '#fff', fontWeight: '800', fontSize: 18 },
  backButton: { 
    marginTop: 15, 
    padding: 14, 
    borderRadius: 15, 
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#bdc3c7',
  },
  backButtonText: { color: '#34495e', fontWeight: '700', fontSize: 16 },
});