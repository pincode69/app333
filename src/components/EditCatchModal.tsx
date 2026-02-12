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
  Image,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { launchImageLibrary, ImagePickerResponse, MediaType } from 'react-native-image-picker';
import { MyCatch } from '../types';
import { catchesManager } from '../catchesManager';
import LinearGradient from 'react-native-linear-gradient';

const FISH_SPECIES = [
  'Perch',
  'Pike',
  'Zander',
  'Bream',
  'Carp',
  'Roach',
  'Other',
];

type Props = {
  visible: boolean;
  onClose: () => void;
  onCatchSaved: (catchItem: MyCatch) => void;
  catchItem?: MyCatch | null;
};

export default function EditCatchModal({ visible, onClose, onCatchSaved, catchItem }: Props) {
  const [species, setSpecies] = useState('Perch');
  const [weight, setWeight] = useState('');
  const [length, setLength] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);

  useEffect(() => {
    if (catchItem) {
      setSpecies(catchItem.species);
      setWeight(catchItem.weight?.toString() || '');
      setLength(catchItem.length?.toString() || '');
      setQuantity(catchItem.quantity.toString());
      setDescription(catchItem.description);
      setPhotos(catchItem.photos || []);
    } else {
      resetForm();
    }
  }, [catchItem, visible]);

  const resetForm = () => {
    setSpecies('Perch');
    setWeight('');
    setLength('');
    setQuantity('1');
    setDescription('');
    setPhotos([]);
  };

  const pickPhoto = () => {
    if (photos.length >= 3) {
      Alert.alert('Limit Reached', 'You can attach up to 3 photos.');
      return;
    }

    launchImageLibrary(
      {
        mediaType: 'photo' as MediaType,
        quality: 0.8,
        selectionLimit: 3 - photos.length,
      },
      (response: ImagePickerResponse) => {
        if (response.didCancel || response.errorCode) {
          return;
        }

        if (response.assets && response.assets.length > 0) {
          const newPhotoUris = response.assets
            .map((asset) => asset.uri)
            .filter((uri): uri is string => uri !== undefined);
          
          if (photos.length + newPhotoUris.length <= 3) {
            setPhotos([...photos, ...newPhotoUris]);
          } else {
            Alert.alert('Limit Reached', 'You can attach up to 3 photos.');
          }
        }
      }
    );
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!species.trim() || !description.trim()) {
      Alert.alert('Error', 'Please fill in species and description fields.');
      return;
    }

    const quantityNum = parseInt(quantity) || 1;
    if (quantityNum < 1) {
      Alert.alert('Error', 'Quantity must be at least 1.');
      return;
    }

    const newCatch: MyCatch = {
      id: catchItem ? catchItem.id : Date.now(),
      species: species.trim(),
      weight: weight ? parseFloat(weight) : undefined,
      length: length ? parseFloat(length) : undefined,
      quantity: quantityNum,
      description: description.trim(),
      photos: photos.length > 0 ? photos : undefined,
    };

    try {
      if (catchItem) {
        await catchesManager.update(newCatch);
      } else {
        await catchesManager.add(newCatch);
      }
      onCatchSaved(newCatch);
      onClose();
      resetForm();
    } catch (error) {
      console.error('Error saving catch:', error);
      Alert.alert('Error', 'Failed to save catch. Please try again.');
    }
  };

  const handleDelete = () => {
    if (!catchItem) return;
    Alert.alert(
      'Delete Catch',
      'Are you sure you want to delete this catch entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await catchesManager.delete(catchItem.id);
              onCatchSaved(catchItem);
              onClose();
              resetForm();
            } catch (error) {
              console.error('Error deleting catch:', error);
              Alert.alert('Error', 'Failed to delete catch. Please try again.');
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
            <Text style={styles.header}>{catchItem ? 'Edit Catch' : 'Add New Catch'}</Text>

            <Text style={styles.label}>Species *</Text>
            <Picker
              selectedValue={species}
              onValueChange={(itemValue) => setSpecies(itemValue)}
              style={styles.picker}
            >
              {FISH_SPECIES.map((s) => (
                <Picker.Item key={s} label={s} value={s} />
              ))}
            </Picker>

            <Text style={styles.label}>Weight (kg or g)</Text>
            <TextInput
              placeholder="e.g., 0.5 or 500"
              placeholderTextColor="#aaa"
              value={weight}
              onChangeText={setWeight}
              keyboardType="decimal-pad"
              style={styles.input}
            />

            <Text style={styles.label}>Length (cm)</Text>
            <TextInput
              placeholder="e.g., 25"
              placeholderTextColor="#aaa"
              value={length}
              onChangeText={setLength}
              keyboardType="decimal-pad"
              style={styles.input}
            />

            <Text style={styles.label}>Quantity *</Text>
            <TextInput
              placeholder="Number of fish caught"
              placeholderTextColor="#aaa"
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="number-pad"
              style={styles.input}
            />

            <Text style={styles.label}>Description *</Text>
            <TextInput
              placeholder="Notes about the catch"
              placeholderTextColor="#aaa"
              value={description}
              onChangeText={setDescription}
              style={[styles.input, { height: 100 }]}
              multiline
            />

            <Text style={styles.label}>Attach Photos (1–3)</Text>
            <View style={styles.photosContainer}>
              {photos.map((uri, index) => (
                <View key={index} style={styles.photoWrapper}>
                  <Image source={{ uri }} style={styles.photo} />
                  <TouchableOpacity
                    style={styles.removePhotoBtn}
                    onPress={() => removePhoto(index)}
                  >
                    <Text style={styles.removePhotoText}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
              {photos.length < 3 && (
                <TouchableOpacity style={styles.addPhotoBtn} onPress={pickPhoto}>
                  <Text style={styles.addPhotoText}>+</Text>
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity style={styles.button} onPress={handleSave}>
              <Image
                source={require('@assets/images/button-bg.png')}
                style={styles.buttonBg}
                resizeMode='cover'
              />
              <Text style={styles.btnText}>{catchItem ? 'Save Changes' : 'Add Catch'}</Text>
            </TouchableOpacity>

            {catchItem && (
              <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
                <Text style={styles.deleteText}>Delete Catch</Text>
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
  buttonBg: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  button: {
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: 6,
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
		borderRadius: 6,
    marginTop: 12,
	},

  cancelBtn: {
  },
  cancelText: {
    paddingVertical: 12,
    color: '#0a0849',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 14,
    fontFamily: 'Roboto',
  },
  photosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 14,
  },
  photoWrapper: {
    position: 'relative',
  },
  photo: {
    width: 80,
    height: 80,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
  },
  removePhotoBtn: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ac0020ff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  removePhotoText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
  },
  addPhotoBtn: {
    width: 80,
    height: 80,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'rgba(10,8,73,0.3)',
    borderStyle: 'dashed',
    backgroundColor: '#f9f9f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addPhotoText: {
    fontSize: 32,
    color: 'rgba(10,8,73,0.5)',
    fontWeight: '300',
  },
});

