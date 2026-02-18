import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { Dimensions, FlatList, Image, SafeAreaView, StatusBar, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router'; // เพิ่มการนำเข้า useRouter

const { width } = Dimensions.get('window');

export default function MenuScreen() {
  const [foods, setFoods] = useState<any[]>([]);
  const isFocused = useIsFocused();
  const router = useRouter(); // ใช้งาน router

  const loadFoods = async () => {
    try {
      const storedFoods = await AsyncStorage.getItem('food_menu');
      setFoods(storedFoods ? JSON.parse(storedFoods) : []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (isFocused) loadFoods();
  }, [isFocused]);

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.imageLink || 'https://via.placeholder.com/150' }}
        style={styles.foodImage}
      />
      <View style={styles.info}>
        <Text style={styles.foodName} numberOfLines={1}>{item.name}</Text>
        <View style={styles.priceTag}>
          <Text style={styles.foodPrice}>{item.price} ฿</Text>
        </View>
      </View>
      <View style={styles.arrowIcon}>
        <Ionicons name="chevron-forward" size={20} color="#CCC" />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>เมนูแนะนำวันนี้</Text>
        <Text style={styles.headerSubtitle}>เลือกอาหารที่คุณต้องการ</Text>
      </View>

      <FlatList
        data={foods}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="fast-food-outline" size={80} color="#DDD" />
            <Text style={styles.emptyText}>ยังไม่มีรายการอาหาร</Text>
            <Text style={styles.emptySubText}>ลองเพิ่มเมนูใหม่ที่ปุ่มด้านล่าง</Text>
          </View>
        }
      />

      {/* เพิ่มส่วน Navigation Bar ด้านล่าง */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navButton} onPress={() => router.push('/add')}>
          <Ionicons name="add-circle" size={28} color="#2ECC71" />
          <Text style={styles.navText}>เพิ่มเมนู</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton} onPress={() => router.push('/manage')}>
          <Ionicons name="trash-bin" size={26} color="#E74C3C" />
          <Text style={styles.navText}>จัดการลบ</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: {paddingTop: 40, paddingHorizontal: 20, paddingVertical: 15, backgroundColor: '#FFF', borderBottomLeftRadius: 25, borderBottomRightRadius: 25, elevation: 2, marginBottom: 10 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  headerSubtitle: { fontSize: 14, color: '#888' },
  listContent: { padding: 16, paddingBottom: 100 },
  card: { flexDirection: 'row', backgroundColor: 'white', borderRadius: 18, padding: 12, marginBottom: 16, alignItems: 'center', elevation: 4 },
  foodImage: { width: 90, height: 90, borderRadius: 15, backgroundColor: '#F0F0F0' },
  info: { flex: 1, marginLeft: 15 },
  foodName: { fontSize: 18, fontWeight: '700', color: '#2D3436', marginBottom: 8 },
  priceTag: { backgroundColor: '#E8F8F0', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, alignSelf: 'flex-start' },
  foodPrice: { fontSize: 15, color: '#2ECC71', fontWeight: 'bold' },
  arrowIcon: { paddingLeft: 5 },
  emptyContainer: { alignItems: 'center', marginTop: width * 0.3 },
  emptyText: { fontSize: 20, fontWeight: 'bold', color: '#AAA', marginTop: 15 },
  emptySubText: { fontSize: 14, color: '#CCC', marginTop: 5, textAlign: 'center' },
  
  // สไตล์สำหรับปุ่มนำทางด้านล่าง
  bottomNav: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#FFF',
    height: 70,
    borderRadius: 35,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  navButton: { alignItems: 'center', justifyContent: 'center' },
  navText: { fontSize: 12, fontWeight: '600', color: '#636E72', marginTop: 2 }
});