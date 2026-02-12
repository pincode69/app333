import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Image
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { FishingLocation } from '../types';
import { fishingManager } from '../fishingManager';
import LinearGradient from 'react-native-linear-gradient';

const LOCATION_TYPES: FishingLocation['type'][] = [
  'fishing_hole',
  'catch_location',
  'danger_zone',
  'shelter',
  'safe_path',
  'crack',
];

type Props = {
  visible: boolean;
  onClose: () => void;
  onLocationSaved: (location: FishingLocation) => void;
  location?: FishingLocation | null;
};

export default function EditLocationModal({ visible, onClose, onLocationSaved, location }: Props) {
  const [name, setName] = useState('');
  const [type, setType] = useState<FishingLocation['type']>('fishing_hole');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [iceThickness, setIceThickness] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (location) {
      setName(location.name);
      setType(location.type);
      setLatitude(location.latitude.toString());
      setLongitude(location.longitude.toString());
      setIceThickness(location.iceThickness?.toString() || '');
      setNotes(location.notes || '');
    } else {
      resetForm();
    }
  }, [location, visible]);

  const resetForm = () => {
    setName('');
    setType('fishing_hole');
    setLatitude('');
    setLongitude('');
    setIceThickness('');
    setNotes('');
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a location name.');
      return;
    }

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    if (isNaN(lat) || isNaN(lng)) {
      Alert.alert('Error', 'Please enter valid latitude and longitude coordinates.');
      return;
    }

    if (lat < -90 || lat > 90) {
      Alert.alert('Error', 'Latitude must be between -90 and 90.');
      return;
    }

    if (lng < -180 || lng > 180) {
      Alert.alert('Error', 'Longitude must be between -180 and 180.');
      return;
    }

    const newLocation: Omit<FishingLocation, 'id'> = {
      name: name.trim(),
      type,
      latitude: lat,
      longitude: lng,
      iceThickness: iceThickness ? parseFloat(iceThickness) : undefined,
      notes: notes.trim() || undefined,
      catches: location?.catches || [],
      photos: location?.photos || [],
      date: location?.date || new Date(),
    };

    try {
      if (location) {
        await fishingManager.updateLocation(location.id, newLocation);
      } else {
        await fishingManager.addLocation(newLocation);
      }
      const allLocations = await fishingManager.getAllLocations();
      const savedLocation = allLocations.find(l => 
        location ? l.id === location.id : l.name === newLocation.name && l.latitude === lat && l.longitude === lng
      );
      if (savedLocation) {
        onLocationSaved(savedLocation);
      }
      onClose();
      resetForm();
    } catch (error) {
      console.error('Error saving location:', error);
      Alert.alert('Error', 'Failed to save location. Please try again.');
    }
  };

  const handleDelete = () => {
    if (!location) return;
    Alert.alert(
      'Delete Location',
      'Are you sure you want to delete this location?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await fishingManager.removeLocation(location.id);
              onLocationSaved(location);
              onClose();
              resetForm();
            } catch (error) {
              console.error('Error deleting location:', error);
              Alert.alert('Error', 'Failed to delete location. Please try again.');
            }
          },
        },
      ]
    );
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.header}>{location ? 'Edit Location' : 'Add New Location'}</Text>

            <Text style={styles.label}>Location Name *</Text>
            <TextInput
              placeholder="e.g., North Fishing Hole"
              placeholderTextColor="#aaa"
              value={name}
              onChangeText={setName}
              style={styles.input}
            />

            <Text style={styles.label}>Location Type *</Text>
            <Picker
              selectedValue={type}
              onValueChange={(itemValue) => setType(itemValue)}
              style={styles.picker}
            >
              {LOCATION_TYPES.map((t) => (
                <Picker.Item key={t} label={t.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())} value={t} />
              ))}
            </Picker>

            <Text style={styles.label}>Latitude *</Text>
            <TextInput
              placeholder="e.g., 48.137"
              placeholderTextColor="#aaa"
              value={latitude}
              onChangeText={setLatitude}
              keyboardType="decimal-pad"
              style={styles.input}
            />

            <Text style={styles.label}>Longitude *</Text>
            <TextInput
              placeholder="e.g., 11.575"
              placeholderTextColor="#aaa"
              value={longitude}
              onChangeText={setLongitude}
              keyboardType="decimal-pad"
              style={styles.input}
            />

            <Text style={styles.label}>Ice Thickness (cm)</Text>
            <TextInput
              placeholder="e.g., 15"
              placeholderTextColor="#aaa"
              value={iceThickness}
              onChangeText={setIceThickness}
              keyboardType="decimal-pad"
              style={styles.input}
            />

            <Text style={styles.label}>Notes</Text>
            <TextInput
              placeholder="Additional notes about this location"
              placeholderTextColor="#aaa"
              value={notes}
              onChangeText={setNotes}
              style={[styles.input, { height: 100 }]}
              multiline
            />

            <TouchableOpacity style={styles.button} onPress={handleSave}>
              <Image
                source={require('@assets/images/button-bg.png')}
                style={styles.buttonBg}
                resizeMode='cover'
              />
              <Text style={styles.btnText}>{location ? 'Save Changes' : 'Add Location'}</Text>
            </TouchableOpacity>

            {location && (
              <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
                <Text style={styles.deleteText}>Delete Location</Text>
              </TouchableOpacity>
            )}

            <LinearGradient
              colors={['#E4EFF4', '#C5D1E0']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.btnCancelCover}
            >
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => {
                  resetForm();
                  onClose();
                }}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </LinearGradient>
            
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  modal: {
    width: '100%',
    maxHeight: '80%',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 16,
  },
  header: {
    color: '#ac0020ff',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    fontFamily: 'Roboto',
    marginBottom: 14,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  label: {
    color: '#0a0849',
    fontWeight: '600',
    marginBottom: 6,
    fontFamily: 'Roboto',
  },
  input: {
    borderWidth: 1,
    borderColor: 'rgba(10,8,73,0.15)',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 10,
    fontSize: 14,
    color: '#0a0849',
    backgroundColor: '#f9f9f9',
    fontFamily: 'Roboto',
  },
  picker: {
    borderWidth: 1,
    borderColor: 'rgba(10,8,73,0.15)',
    borderRadius: 6,
    marginBottom: 14,
    backgroundColor: '#f9f9f9',
  },
  button: {
    borderRadius: 6,
    marginTop: 6,
    overflow: 'hidden'
  },
  buttonBg: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  btnText: {
    paddingVertical: 12,
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontFamily: 'Roboto',
  },
  deleteBtn: {
    backgroundColor: '#fff1f3',
    borderRadius: 6,
    paddingVertical: 12,
    marginTop: 12,
  },
  deleteText: {
    color: '#ac0020ff',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 14,
    fontFamily: 'Roboto',
  },
  btnCancelCover: {
    marginTop: 12,
    borderRadius: 6,
  },
  cancelBtn: {
    paddingVertical: 12,
  },
  cancelText: {
    color: '#0a0849',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 14,
    fontFamily: 'Roboto',
  },
});

