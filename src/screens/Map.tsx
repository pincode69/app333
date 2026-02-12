import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  ImageBackground,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HeaderComponent from '../components/HeaderComponent';
import BottomFloatingMenu from '../components/BottomFloatingMenu';
import { useFocusEffect } from '@react-navigation/native';
import { fishingManager } from '../fishingManager';
import { FishingLocation } from '../types';
import { SosIcon } from '../components/icon/SosIcon';
import { LocationIcon } from '../components/icon/LocationIcon';
import { FishingHoleIcon } from '../components/icon/FishingHoleIcon';
import { CatchLocationIcon } from '../components/icon/CatchLocationIcon';
import { ShelterIcon } from '../components/icon/ShelterIcon';
import { SafePathIcon } from '../components/icon/SafePathIcon';
import { CrackIcon } from '../components/icon/CrackIcon';
import { WebView } from 'react-native-webview';
import EditLocationModal from '../components/EditLocationModal';
import LinearGradient from 'react-native-linear-gradient';

const LOCATION_TYPE_ICONS: Record<FishingLocation['type'], React.ComponentType<{ color?: string; width?: number; height?: number }>> = {
  fishing_hole: FishingHoleIcon,
  catch_location: CatchLocationIcon,
  danger_zone: SosIcon,
  shelter: ShelterIcon,
  safe_path: SafePathIcon,
  crack: CrackIcon,
};

const LOCATION_TYPE_LABELS: Record<FishingLocation['type'], string> = {
  fishing_hole: 'Fishing Hole',
  catch_location: 'Catch Location',
  danger_zone: 'Danger Zone',
  shelter: 'Shelter',
  safe_path: 'Safe Path',
  crack: 'Crack',
};

export default function MapScreen() {
  const [locations, setLocations] = useState<FishingLocation[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<FishingLocation | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingLocation, setEditingLocation] = useState<FishingLocation | null>(null);

  useFocusEffect(
    useCallback(() => {
      const loadLocations = async () => {
        const all = await fishingManager.getAllLocations();
        setLocations(all);
      };
      loadLocations();
    }, [])
  );

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleAddLocation = () => {
    setEditingLocation(null);
    setModalVisible(true);
  };

  const handleEditLocation = (location: FishingLocation) => {
    setEditingLocation(location);
    setSelectedLocation(null);
    setModalVisible(true);
  };

  const handleLocationSaved = async (savedLocation: FishingLocation) => {
    if (editingLocation) {
      setLocations((prev) => prev.map((loc) => (loc.id === savedLocation.id ? savedLocation : loc)));
    } else {
      setLocations((prev) => [savedLocation, ...prev]);
    }
    const all = await fishingManager.getAllLocations();
    setLocations(all);
  };

  const handleDeleteLocation = async (location: FishingLocation) => {
    Alert.alert(
      'Delete Location',
      `Are you sure you want to delete "${location.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await fishingManager.removeLocation(location.id);
              setLocations((prev) => prev.filter((l) => l.id !== location.id));
              if (selectedLocation?.id === location.id) {
                setSelectedLocation(null);
              }
            } catch (error) {
              console.error('Error deleting location:', error);
              Alert.alert('Error', 'Failed to delete location. Please try again.');
            }
          },
        },
      ]
    );
  };

  const getMapHtml = () => {
    const locationsJson = JSON.stringify(
      locations.map(loc => ({
        id: loc.id,
        name: loc.name,
        type: loc.type,
        lat: loc.latitude,
        lng: loc.longitude,
        iceThickness: loc.iceThickness,
      }))
    );

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta name="viewport" content="initial-scale=1.0, maximum-scale=1.0">
          <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />
          <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
          <style>
            html, body, #map { height: 100%; margin: 0; padding: 0; }
            .location-marker { font-size: 20px; }
          </style>
        </head>
        <body>
          <div id="map"></div>
          <script>
            const locations = ${locationsJson};
            const map = L.map('map').setView([48.137, 11.575], 3);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
              maxZoom: 18,
              attribution: '&copy; OpenStreetMap contributors'
            }).addTo(map);

            const typeIcons = {
              'fishing_hole': '🕳️',
              'catch_location': '🎣',
              'danger_zone': '⚠️',
              'shelter': '🏕️',
              'safe_path': '🛷',
              'crack': '❄️'
            };

            locations.forEach(loc => {
              const icon = L.divIcon({
                className: 'location-marker',
                html: typeIcons[loc.type] || '📍',
                iconSize: [30, 30],
                iconAnchor: [15, 15]
              });
              
              const marker = L.marker([loc.lat, loc.lng], { icon: icon }).addTo(map);
              const popupContent = '<b>' + loc.name + '</b><br/>' + 
                (loc.iceThickness ? 'Ice: ' + loc.iceThickness + ' cm' : '');
              marker.bindPopup(popupContent);
            });

            if (locations.length > 0) {
              const group = new L.featureGroup(locations.map(loc => 
                L.marker([loc.lat, loc.lng])
              ));
              map.fitBounds(group.getBounds().pad(0.1));
            }
          </script>
        </body>
      </html>
    `;
  };

  return (
    <ImageBackground
      source={require('@assets/images/bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeContainer}>
          <HeaderComponent title="Fishing Map" showAddBtn={true} onAddPress={handleAddLocation} />

          <View style={styles.mapContainer}>
            <WebView
              originWhitelist={['*']}
              source={{ html: getMapHtml() }}
              style={styles.map}
              javaScriptEnabled
              key={locations.length}
            />
          </View>

          {locations.length > 0 && (
            <View style={styles.locationsList}>
              <Text style={styles.locationsTitle}>Saved Locations</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.locationsScroll}
              >
                {locations.map((location) => (
                  <TouchableOpacity
                    key={location.id}
                    style={[
                      styles.locationCard,
                      selectedLocation?.id === location.id && styles.locationCardSelected,
                    ]}
                    onPress={() => setSelectedLocation(location)}
                    onLongPress={() => handleEditLocation(location)}
                  >
                    <View style={styles.locationIcon}>
                      {React.createElement(LOCATION_TYPE_ICONS[location.type], { color: '#FFF', width: 32, height: 32 })}
                    </View>
                    <Text style={styles.locationName} numberOfLines={1}>
                      {location.name}
                    </Text>
                    <Text style={styles.locationType}>
                      {LOCATION_TYPE_LABELS[location.type]}
                    </Text>
                    {location.iceThickness && (
                      <Text style={styles.locationDetail}>
                        Ice: {location.iceThickness} cm
                      </Text>
                    )}
                    {location.catches && location.catches.length > 0 && (
                      <Text style={styles.locationDetail}>
                        {location.catches.length} catch{location.catches.length > 1 ? 'es' : ''}
                      </Text>
                    )}
                    <Text style={styles.locationDate}>
                      {formatDate(location.date)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}

          {selectedLocation && (
            <>
              <TouchableOpacity
                style={styles.overlay}
                activeOpacity={1}
                onPress={() => setSelectedLocation(null)}
              />
              <View style={styles.locationDetailsContainer}>
                <View style={styles.locationDetails}>
                  <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.locationDetailsHeader}>
                      <View style={styles.locationDetailsTitleContainer}>
                        <View style={styles.locationDetailsIcon}>
                          {React.createElement(LOCATION_TYPE_ICONS[selectedLocation.type], { color: '#0a0849', width: 24, height: 24 })}
                        </View>
                        <Text style={styles.locationDetailsTitle}>
                          {selectedLocation.name}
                        </Text>
                      </View>
                      <TouchableOpacity onPress={() => setSelectedLocation(null)}>
                        <Text style={styles.closeButton}>✕</Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.locationDetailsType}>
                      {LOCATION_TYPE_LABELS[selectedLocation.type]}
                    </Text>
                    <Text style={styles.locationDetailsText}>
                      Coordinates: {selectedLocation.latitude.toFixed(6)}, {selectedLocation.longitude.toFixed(6)}
                    </Text>
                    {selectedLocation.iceThickness && (
                      <Text style={styles.locationDetailsText}>
                        Ice Thickness: {selectedLocation.iceThickness} cm
                      </Text>
                    )}
                    {selectedLocation.notes && (
                      <Text style={styles.locationDetailsText}>
                        Notes: {selectedLocation.notes}
                      </Text>
                    )}
                    {selectedLocation.catches && selectedLocation.catches.length > 0 && (
                      <View style={styles.catchesSection}>
                        <Text style={styles.catchesTitle}>Catches:</Text>
                        {selectedLocation.catches.map((catchItem, index) => (
                          <Text key={index} style={styles.catchItem}>
                            • {catchItem.species} {catchItem.size && `(${catchItem.size} cm)`}
                          </Text>
                        ))}
                      </View>
                    )}
                    <Text style={styles.locationDetailsDate}>
                      Date: {formatDate(selectedLocation.date)}
                    </Text>
                    <View style={styles.locationDetailsActions}>
                      
                      <TouchableOpacity
                        style={styles.editButton}
                        onPress={() => handleEditLocation(selectedLocation)}
                      >
                        <Image
                          source={require('@assets/images/button-bg.png')}
                          style={styles.buttonBg}
                          resizeMode='cover'
                        />
                        <Text style={styles.editButtonText}>Edit</Text>
                      </TouchableOpacity>
                      
                      <LinearGradient
                        colors={['#E4EFF4', '#C5D1E0']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.btnDeleteCover}
                      >
                        <TouchableOpacity
                          style={styles.deleteButton}
                          onPress={() => handleDeleteLocation(selectedLocation)}
                        >
                          <Text style={styles.deleteButtonText}>Delete</Text>
                        </TouchableOpacity>
                      </LinearGradient>
                    </View>
                  </ScrollView>
                </View>
              </View>
            </>
          )}

          {locations.length === 0 && (
            <View style={styles.emptyState}>
              <View style={styles.emptyStateIconContainer}>
                <LocationIcon color="#FFF" />
              </View>
              <Text style={styles.emptyStateTitle}>No Locations Marked</Text>
              <Text style={styles.emptyStateText}>
                Mark fishing holes, catch locations, danger zones, and safe paths on the map to build your ice fishing knowledge.
              </Text>
            </View>
          )}

          <BottomFloatingMenu />

          <EditLocationModal
            visible={modalVisible}
            location={editingLocation}
            onClose={() => {
              setModalVisible(false);
              setEditingLocation(null);
            }}
            onLocationSaved={handleLocationSaved}
          />
        </SafeAreaView>
      </SafeAreaProvider>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1 },
  background: { flex: 1, width: '100%' },
  mapContainer: {
    flex: 1,
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 20,
    borderRadius: 4,
    overflow: 'hidden',
    borderColor: '#fff',
    borderWidth: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  map: { flex: 1, backgroundColor: 'rgba(255, 255, 255,0.5)' },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  mapPlaceholderText: {
    fontSize: 64,
    marginBottom: 16,
  },
  mapPlaceholderLabel: {
    fontSize: 20,
    color: '#fff',
    fontFamily: 'Roboto',
    fontWeight: '600',
    marginBottom: 8,
  },
  mapPlaceholderHint: {
    fontSize: 14,
    color: '#fff',
    fontFamily: 'Roboto',
    textAlign: 'center',
  },
  locationsList: {
    marginHorizontal: 16,
    marginBottom: 100,
  },
  locationsTitle: {
    fontSize: 18,
    color: '#fff',
    fontFamily: 'Roboto',
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  locationsScroll: {
    gap: 12,
    paddingRight: 16,
  },
  locationCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 4,
    padding: 14,
    width: 180,
    borderWidth: 1,
    borderColor: '#fff',
  },
  locationCardSelected: {
    borderColor: '#ac0020ff',
    backgroundColor: 'rgba(253, 9, 54, 0.1)',
  },
  locationIcon: {
    width: 32,
    height: 32,
    marginBottom: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationName: {
    fontSize: 16,
    color: '#fff',
    fontFamily: 'Roboto',
    fontWeight: '600',
    marginBottom: 4,
  },
  locationType: {
    fontSize: 12,
    color: '#d9d9d9',
    fontFamily: 'Roboto',
    marginBottom: 6,
  },
  locationDetail: {
    fontSize: 11,
    color: '#a5a5a5',
    fontFamily: 'Roboto',
    marginBottom: 2,
  },
  locationDate: {
    fontSize: 10,
    color: '#888',
    fontFamily: 'Roboto',
    marginTop: 4,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    zIndex: 1000,
  },
  locationDetailsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1001,
    paddingHorizontal: 20,
  },
  locationDetails: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ac0020ff',
    width: '100%',
    maxWidth: 400,
    maxHeight: '80%',
  },
  locationDetailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationDetailsTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locationDetailsIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationDetailsTitle: {
    fontSize: 18,
    color: '#0a0849',
    fontFamily: 'Roboto',
    fontWeight: 'bold',
    flex: 1,
  },
  closeButton: {
    fontSize: 24,
    color: '#0a0849',
    fontWeight: 'bold',
  },
  locationDetailsType: {
    fontSize: 14,
    color: '#666',
    fontFamily: 'Roboto',
    marginBottom: 8,
  },
  locationDetailsText: {
    fontSize: 14,
    color: '#0a0849',
    fontFamily: 'Roboto',
    marginBottom: 4,
  },
  catchesSection: {
    marginTop: 8,
    marginBottom: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  catchesTitle: {
    fontSize: 14,
    color: '#0a0849',
    fontFamily: 'Roboto',
    fontWeight: '600',
    marginBottom: 4,
  },
  catchItem: {
    fontSize: 13,
    color: '#666',
    fontFamily: 'Roboto',
    marginBottom: 2,
  },
  locationDetailsDate: {
    fontSize: 12,
    color: '#888',
    fontFamily: 'Roboto',
    marginTop: 4,
  },
  locationDetailsActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  
  buttonBg: {
    position: 'absolute',
    width: '100%',
    height: '100%'
  },
  editButton: {
    flex: 1,
    borderRadius: 6,
    alignItems: 'center',
    overflow: 'hidden'
  },
  editButtonText: {
    color: '#fff',
    fontFamily: 'Roboto',
    fontWeight: '600',
    fontSize: 14,
    paddingVertical: 10,
  },
  btnDeleteCover: {
    flex: 1,
    borderRadius: 6,
  },
  deleteButton: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#0a0849',
    fontFamily: 'Roboto',
    fontWeight: '600',
    fontSize: 14,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingBottom: 100,
  },
  emptyStateIconContainer: {
    width: 64,
    height: 64,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateTitle: {
    fontSize: 20,
    color: '#fff',
    fontFamily: 'Roboto',
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateText: {
    fontSize: 14,
    color: '#d9d9d9',
    fontFamily: 'Roboto',
    textAlign: 'center',
    lineHeight: 20,
  },
});
