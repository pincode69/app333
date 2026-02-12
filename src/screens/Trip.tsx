import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  ImageBackground,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import BottomFloatingMenu from '../components/BottomFloatingMenu';
import { tripManager } from '../tripManager';
import { Trip, Status } from '../types';
import { backColorStatus } from '../types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/HomeStack';
import { BackIcon } from '../components/icon/BackIcon';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'trip'>;
type RouteParams = {
  trip: { id: number };
};

export default function TripScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp<RouteParams, 'trip'>>();
  const { id } = route.params;

  const [trip, setTrip] = useState<Trip | null>(null);
  const [editedTrip, setEditedTrip] = useState<Omit<Trip, 'id'>>({
    title: '',
    description: '',
    status: 'to do',
    tasks: [],
    points: [],
    startDate: new Date(),
    endDate: new Date(),
    location: '',
    participants: [],
    budget: 0,
    expenses: 0,
  });

  const [currentPoint, setCurrentPoint] = useState('');
  const [currentParticipant, setCurrentParticipant] = useState('');
  const [startDateText, setStartDateText] = useState('');
  const [endDateText, setEndDateText] = useState('');

  const formatDateInput = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  useEffect(() => {
    const fetchTrip = async () => {
      const all = await tripManager.getAll();
      const found = all.find((t) => t.id === id) || null;
      setTrip(found);
      if (found) {
        setEditedTrip({
          title: found.title,
          description: found.description,
          status: found.status,
          tasks: found.tasks,
          points: found.points,
          startDate: found.startDate,
          endDate: found.endDate,
          location: found.location,
          participants: found.participants,
          budget: found.budget,
          expenses: found.expenses,
        });
        setStartDateText(formatDateInput(found.startDate));
        setEndDateText(formatDateInput(found.endDate));
      }
    };
    fetchTrip();
  }, [id]);

  const addPoint = () => {
    if (currentPoint.trim()) {
      setEditedTrip(prev => ({
        ...prev,
        points: [...prev.points, currentPoint.trim()],
      }));
      setCurrentPoint('');
    }
  };

  const removePoint = (index: number) => {
    setEditedTrip(prev => ({
      ...prev,
      points: prev.points.filter((_, i) => i !== index),
    }));
  };

  const addParticipant = () => {
    if (currentParticipant.trim()) {
      setEditedTrip(prev => ({
        ...prev,
        participants: [...prev.participants, currentParticipant.trim()],
      }));
      setCurrentParticipant('');
    }
  };

  const removeParticipant = (index: number) => {
    setEditedTrip(prev => ({
      ...prev,
      participants: prev.participants.filter((_, i) => i !== index),
    }));
  };

  const parseDate = (dateString: string): Date | null => {
    if (!dateString.trim()) return null;
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? null : date;
  };

  const handleDelete = async () => {
    if (!trip) return;
    Alert.alert('Delete Trip', 'Are you sure you want to delete this trip?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await tripManager.remove(trip.id);
          navigation.goBack();
        },
      },
    ]);
  };

  const markAsDone = async () => {
    if (!trip) return;
    const newStatus: Status = trip.status === 'done' ? 'to do' : 'done';
    const updated = await tripManager.update(trip.id, { status: newStatus });
    const updatedTrip = updated.find(t => t.id === trip.id) || null;
    setTrip(updatedTrip);
    if (updatedTrip) {
      setEditedTrip(prev => ({ ...prev, status: updatedTrip.status }));
    }
  };

  const handleSaveEdit = async () => {
    if (!trip) return;
    if (!editedTrip.title.trim()) {
      Alert.alert('Error', 'Please enter a trip title');
      return;
    }
    if (!editedTrip.location.trim()) {
      Alert.alert('Error', 'Please enter a location');
      return;
    }

    const startDate = parseDate(startDateText);
    const endDate = parseDate(endDateText);

    if (!startDate) {
      Alert.alert('Error', 'Please enter a valid start date (YYYY-MM-DD)');
      return;
    }
    if (!endDate) {
      Alert.alert('Error', 'Please enter a valid end date (YYYY-MM-DD)');
      return;
    }
    if (endDate < startDate) {
      Alert.alert('Error', 'End date must be after start date');
      return;
    }

    const updatedTrip = {
      ...editedTrip,
      startDate,
      endDate,
    };

    const updated = await tripManager.update(trip.id, updatedTrip);
    const updatedTripResult = updated.find(t => t.id === trip.id) || null;
    setTrip(updatedTripResult);
    if (updatedTripResult) {
      setEditedTrip(prev => ({
        ...prev,
        ...updatedTripResult,
      }));
      setStartDateText(formatDateInput(updatedTripResult.startDate));
      setEndDateText(formatDateInput(updatedTripResult.endDate));
    }
    Alert.alert('Saved', 'Trip updated successfully');
  };

  if (!trip) {
    return (
      <ImageBackground
        source={require('@assets/images/bg.png')}
        style={styles.background}
        resizeMode="cover"
      >
        <SafeAreaProvider>
          <SafeAreaView style={styles.safeContainer}>
            <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
              <BackIcon color="#FFF" />
              <Text style={styles.backText}>Go Back</Text>
            </TouchableOpacity>
            <Text style={styles.emptyText}>There is no trip.</Text>
          </SafeAreaView>
        </SafeAreaProvider>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground
      source={require('@assets/images/bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeContainer}>
          <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
            <BackIcon color="#FFF" />
            <Text style={styles.backText}>Go Back</Text>
          </TouchableOpacity>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >
            <View style={styles.top}>
              <Text
                style={[
                  styles.value,
                  {
                    backgroundColor: backColorStatus[editedTrip.status],
                    color: '#FFF',
                    alignSelf: 'flex-start',
                  },
                ]}
              >
                {editedTrip.status === 'to do' ? 'IN PROGRESS' : 'DONE'}
              </Text>

              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={markAsDone}
              >
                <View style={[styles.checkbox, editedTrip.status === 'done' && styles.checkboxChecked]}>
                  {editedTrip.status === 'done' && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.checkboxLabel}>Done</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.infoBlock}>
              <Text style={styles.label}>Title</Text>
              <TextInput
                style={styles.input}
                value={editedTrip.title}
                onChangeText={(text) =>
                  setEditedTrip((prev) => ({ ...prev, title: text }))
                }
                placeholder="Enter title"
                placeholderTextColor="rgba(0,0,0,0.4)"
              />
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.label}>Location</Text>
              <TextInput
                style={styles.input}
                value={editedTrip.location}
                onChangeText={(text) =>
                  setEditedTrip((prev) => ({ ...prev, location: text }))
                }
                placeholder="Enter location"
                placeholderTextColor="rgba(0,0,0,0.4)"
              />
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.inputBig]}
                multiline
                value={editedTrip.description}
                onChangeText={(text) =>
                  setEditedTrip((prev) => ({ ...prev, description: text }))
                }
                placeholder="Enter description"
                placeholderTextColor="rgba(0,0,0,0.4)"
              />
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.label}>Start Date (YYYY-MM-DD)</Text>
              <TextInput
                style={styles.input}
                value={startDateText}
                onChangeText={setStartDateText}
                placeholder="2024-01-15"
                placeholderTextColor="rgba(0,0,0,0.4)"
              />
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.label}>End Date (YYYY-MM-DD)</Text>
              <TextInput
                style={styles.input}
                value={endDateText}
                onChangeText={setEndDateText}
                placeholder="2024-01-20"
                placeholderTextColor="rgba(0,0,0,0.4)"
              />
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.label}>Budget</Text>
              <TextInput
                style={styles.input}
                value={editedTrip.budget.toString()}
                onChangeText={(text) => {
                  const budget = parseFloat(text) || 0;
                  setEditedTrip((prev) => ({ ...prev, budget }));
                }}
                placeholder="0"
                placeholderTextColor="rgba(0,0,0,0.4)"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.label}>Expenses</Text>
              <TextInput
                style={styles.input}
                value={editedTrip.expenses.toString()}
                onChangeText={(text) => {
                  const expenses = parseFloat(text) || 0;
                  setEditedTrip((prev) => ({ ...prev, expenses }));
                }}
                placeholder="0"
                placeholderTextColor="rgba(0,0,0,0.4)"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.label}>Status</Text>
              <View style={styles.statusRow}>
                {(['to do', 'done'] as Status[]).map((status) => (
                  <TouchableOpacity
                    key={status}
                    style={[
                      styles.statusBtn,
                      editedTrip.status === status && styles.activeStatus,
                    ]}
                    onPress={() =>
                      setEditedTrip((prev) => ({ ...prev, status }))
                    }
                  >
                    <Text
                      style={[
                        styles.statusText,
                        editedTrip.status === status &&
                          styles.activeStatusText,
                      ]}
                    >
                      {status === 'to do' ? 'TO DO' : 'DONE'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.label}>Points of Interest</Text>
              <View style={styles.addItemRow}>
                <TextInput
                  style={[styles.input, styles.inputFlex]}
                  value={currentPoint}
                  onChangeText={setCurrentPoint}
                  placeholder="Add a point"
                  placeholderTextColor="rgba(0,0,0,0.4)"
                  onSubmitEditing={addPoint}
                />
                <TouchableOpacity style={styles.addBtn} onPress={addPoint}>
                  <Text style={styles.addBtnText}>+</Text>
                </TouchableOpacity>
              </View>
              {editedTrip.points.length > 0 && (
                <View style={styles.itemsList}>
                  {editedTrip.points.map((point, index) => (
                    <View key={index} style={styles.itemRow}>
                      <Text style={styles.itemText}>{point}</Text>
                      <TouchableOpacity onPress={() => removePoint(index)}>
                        <Text style={styles.removeBtn}>×</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.label}>Participants</Text>
              <View style={styles.addItemRow}>
                <TextInput
                  style={[styles.input, styles.inputFlex]}
                  value={currentParticipant}
                  onChangeText={setCurrentParticipant}
                  placeholder="Add a participant"
                  placeholderTextColor="rgba(0,0,0,0.4)"
                  onSubmitEditing={addParticipant}
                />
                <TouchableOpacity style={styles.addBtn} onPress={addParticipant}>
                  <Text style={styles.addBtnText}>+</Text>
                </TouchableOpacity>
              </View>
              {editedTrip.participants.length > 0 && (
                <View style={styles.itemsList}>
                  {editedTrip.participants.map((participant, index) => (
                    <View key={index} style={styles.itemRow}>
                      <Text style={styles.itemText}>{participant}</Text>
                      <TouchableOpacity onPress={() => removeParticipant(index)}>
                        <Text style={styles.removeBtn}>×</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}
            </View>

            <View>
              <TouchableOpacity
                style={[styles.btn, styles.saveBtn]}
                onPress={handleSaveEdit}
              >
                <Text style={styles.btnText}>Save Changes</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, styles.deleteBtn]}
                onPress={handleDelete}
              >
                <Text style={[styles.btnText, styles.btnDeleteTxt]}>Delete Trip</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </SafeAreaView>
      </SafeAreaProvider>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  background: {
    flex: 1,
    width: '100%',
    backgroundColor: '#0a0849',
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  backText: {
    color: '#FFF',
    fontSize: 18,
    fontFamily: 'Roboto',
  },
  emptyText: {
    color: '#FFF',
    textAlign: 'center',
    fontSize: 18,
    marginTop: 40,
    fontFamily: 'Roboto',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 100,
    gap: 24,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoBlock: {
    gap: 10,
  },
  label: {
    fontFamily: 'Roboto',
    fontSize: 16,
    color: '#FFF',
    marginBottom: 6,
  },
  value: {
    fontFamily: 'Roboto',
    fontSize: 15,
    color: '#EDEDED',
    borderWidth: 1,
    borderColor: '#FFF',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 14,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#FFF',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: '#18B800',
    borderColor: '#18B800',
  },
  checkmark: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    color: '#FFF',
    fontFamily: 'Roboto',
    fontSize: 15,
  },
  btn: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  deleteBtn: {
    backgroundColor: 'rgba(163, 42, 42, 1)',
  },
  saveBtn: {
    backgroundColor: '#FFF',
  },
  btnDeleteTxt: {
    color: '#FFF',
  },
  btnText: {
    color: '#0a0849',
    fontFamily: 'Roboto',
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#000',
    fontFamily: 'Roboto',
    borderWidth: 1,
    borderColor: '#E9E9E9',
  },
  inputBig: {
    height: 100,
    textAlignVertical: 'top',
  },
  inputFlex: {
    flex: 1,
    marginRight: 10,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
  },
  statusBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFF',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  activeStatus: {
    backgroundColor: '#FFF',
  },
  statusText: {
    fontFamily: 'Roboto',
    color: '#FFF',
    fontSize: 15,
  },
  activeStatusText: {
    color: '#0a0849',
  },
  addItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addBtn: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnText: {
    fontSize: 24,
    color: '#0a0849',
    fontWeight: 'bold',
  },
  itemsList: {
    marginTop: 10,
    gap: 8,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: 10,
    borderRadius: 8,
  },
  itemText: {
    fontFamily: 'Roboto',
    color: '#FFF',
    fontSize: 14,
    flex: 1,
  },
  removeBtn: {
    fontSize: 24,
    color: '#ac0020ff',
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
});

