import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, SafeAreaView, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import { useRouter } from 'expo-router';

export default function ManageScreen() {
  const [foods, setFoods] = useState<any[]>([]);
  const isFocused = useIsFocused();
  const router = useRouter();

  const loadFoods = async () => {
    try {
      const data = await AsyncStorage.getItem('food_menu');
      if (data) {
        setFoods(JSON.parse(data));
      } else {
        setFoods([]);
      }
    } catch (error) {
      console.error("Error loading foods:", error);
    }
  };

  useEffect(() => {
    if (isFocused) {
      loadFoods();
    }
  }, [isFocused]);

  const deleteItem = (id: number) => {
    Alert.alert(
      "ยืนยันการลบ",
      "คุณต้องการลบรายการเมนูนี้ใช่หรือไม่?",
      [
        { text: "ยกเลิก", style: "cancel" },
        { 
          text: "ลบ", 
          style: "destructive", 
          onPress: async () => {
            const updatedMenu = foods.filter(item => item.id !== id);
            await AsyncStorage.setItem('food_menu', JSON.stringify(updatedMenu));
            setFoods(updatedMenu);
          } 
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header ปรับปรุงใหม่ */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>จัดการเมนูอาหาร</Text>
          <Text style={styles.headerSubtitle}>แก้ไขหรือลบรายการอาหารของคุณ</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{foods.length} รายการ</Text>
        </View>
      </View>

      <FlatList
        data={foods}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.itemInfo}>
              <View style={styles.iconCircle}>
                <Ionicons name="fast-food" size={20} color="#3498db" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemText}>{item.name}</Text>
                <View style={styles.priceContainer}>
                  <Text style={styles.itemPrice}>{item.price} ฿</Text>
                </View>
              </View>
            </View>
            
            <TouchableOpacity 
              style={styles.deleteButton} 
              onPress={() => deleteItem(item.id)}
              activeOpacity={0.7}
            >
              <Ionicons name="trash" size={20} color="#FF3B30" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyWrapper}>
            <Ionicons name="receipt-outline" size={80} color="#DDD" />
            <Text style={styles.emptyText}>ไม่มีรายการให้จัดการ</Text>
            <Text style={styles.emptySubText}>คุณสามารถเพิ่มเมนูได้ที่หน้า "เพิ่มเมนู"</Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.backHomeButton} 
          onPress={() => router.replace('/')}
          activeOpacity={0.8}
        >
          <Ionicons name="home" size={20} color="white" />
          <Text style={styles.backHomeText}> กลับไปหน้าหลัก</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA' 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 35,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2c3e50',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#95a5a6',
    marginTop: 2,
  },
  badge: {
    backgroundColor: '#ebf5fb',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  badgeText: {
    color: '#3498db',
    fontWeight: 'bold',
    fontSize: 12,
  },
  listContent: {
    padding: 20,
    paddingBottom: 120,
  },
  card: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15, 
    borderRadius: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  itemInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f7fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  itemText: { 
    fontSize: 17,
    fontWeight: '700',
    color: '#2d3436'
  },
  priceContainer: {
    backgroundColor: '#f1f2f6',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 5,
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 14,
    color: '#27ae60',
    fontWeight: 'bold'
  },
  deleteButton: {
    padding: 12,
    backgroundColor: '#fff5f5',
    borderRadius: 15,
  },
  emptyWrapper: { 
    alignItems: 'center', 
    marginTop: 80 
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#bdc3c7',
    marginTop: 15,
  },
  emptySubText: {
    fontSize: 14,
    color: '#dcdde1',
    marginTop: 5,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  backHomeButton: {
    backgroundColor: '#2c3e50',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    borderRadius: 18,
    elevation: 5,
  },
  backHomeText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  }
});