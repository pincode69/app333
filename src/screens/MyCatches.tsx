import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  ImageBackground,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import HeaderComponent from '../components/HeaderComponent';
import BottomFloatingMenu from '../components/BottomFloatingMenu';
import { MyCatch } from '../types';
import { catchesManager } from '../catchesManager';
import EditCatchModal from '../components/EditCatchModal';

export default function MyCatchesScreen() {
  const [catches, setCatches] = useState<MyCatch[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingCatch, setEditingCatch] = useState<MyCatch | null>(null);

  const loadData = async () => {
    const savedCatches = await catchesManager.getAll();
    setCatches(savedCatches);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleAddCatch = () => {
    setEditingCatch(null);
    setModalVisible(true);
  };

  const handleEditCatch = (catchItem: MyCatch) => {
    setEditingCatch(catchItem);
    setModalVisible(true);
  };

  const handleCatchSaved = (savedCatch: MyCatch) => {
    loadData();
  };

  const renderItem = ({ item }: { item: MyCatch }) => (
    <TouchableOpacity
      style={styles.catchItem}
      onPress={() => handleEditCatch(item)}
      activeOpacity={0.7}
    >
      <View style={styles.catchHeader}>
        <Text style={styles.catchSpecies}>{item.species}</Text>
        <Text style={styles.catchQuantity}>x{item.quantity}</Text>
      </View>
      <View style={styles.catchDetails}>
        {item.weight && (
          <Text style={styles.catchDetail}>Weight: {item.weight} {item.weight < 1 ? 'g' : 'kg'}</Text>
        )}
        {item.length && (
          <Text style={styles.catchDetail}>Length: {item.length} cm</Text>
        )}
      </View>
      <Text style={styles.catchDescription} numberOfLines={2}>
        {item.description}
      </Text>
      {item.photos && item.photos.length > 0 && (
        <View style={styles.catchPhotos}>
          {item.photos.slice(0, 3).map((photoUri, index) => (
            <Image
              key={index}
              source={{ uri: photoUri }}
              style={styles.catchPhoto}
            />
          ))}
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <ImageBackground
      source={require('@assets/images/bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeContainer}>
          <HeaderComponent title="My Catches" showAddBtn={false} />

          <View style={styles.introContainer}>
            <Text style={styles.introText}>
              Track and manage all your ice fishing catches. Record species, size, weight, and notes for each catch.
            </Text>
            <Text style={styles.introSubText}>Ready to add a new catch?</Text>

            <TouchableOpacity style={styles.addButton} onPress={handleAddCatch}>
              <Text style={styles.addButtonText}>+ Add New Catch</Text>
            </TouchableOpacity>
          </View>

          {catches.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No catches recorded yet</Text>
              <Text style={styles.emptySub}>
                Start tracking your ice fishing success by adding your first catch.
              </Text>
            </View>
          ) : (
            <FlatList
              data={catches}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderItem}
              contentContainerStyle={styles.listContainer}
            />
          )}

          <EditCatchModal
            visible={modalVisible}
            catchItem={editingCatch}
            onClose={() => setModalVisible(false)}
            onCatchSaved={handleCatchSaved}
          />

          <BottomFloatingMenu />
        </SafeAreaView>
      </SafeAreaProvider>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    justifyContent: 'space-between',
    
  },
  background: {
    flex: 1,
  },
  introContainer: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 20,
  },
  introText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Roboto',
    lineHeight: 22,
    textAlign: 'center',
    opacity: 0.9,
  },
  introSubText: {
    color: '#ac0020ff',
    fontWeight: '700',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 8,
    textTransform: 'uppercase',
    fontFamily: 'Roboto',
    letterSpacing: 0.8,
  },
  addButton: {
    backgroundColor: '#ac0020ff',
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignSelf: 'center',
    marginTop: 16,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontFamily: 'Roboto',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    marginBottom: 60,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    fontFamily: 'Roboto',
  },
  emptySub: {
    fontSize: 15,
    color: '#d9d9d9',
    textAlign: 'center',
    lineHeight: 22,
    opacity: 0.9,
    fontFamily: 'Roboto',
    fontWeight: '500',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  catchItem: {
    backgroundColor: 'rgba(255,255,255, 1)',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  catchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  catchSpecies: {
    fontSize: 18,
    fontWeight: '700',
    color: 'rgba(19, 37, 101, 1)',
    fontFamily: 'Roboto',
  },
  catchQuantity: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ac0020ff',
    fontFamily: 'Roboto',
  },
  catchDetails: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  catchDetail: {
    fontSize: 14,
    color: 'rgba(19, 37, 101, 1)',
    fontFamily: 'Roboto',
  },
  catchDescription: {
    fontSize: 14,
    color: 'rgba(19, 37, 101, 1)',
    fontFamily: 'Roboto',
    lineHeight: 20,
    marginTop: 8,
  },
  catchPhotos: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  catchPhoto: {
    width: 60,
    height: 60,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
  },
});

