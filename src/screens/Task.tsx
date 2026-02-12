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
import { tasksManager } from '../tasksManager';
import { Task, Priority } from '../types';
import { backColorStatus } from '../types';
import { BackIcon } from '../components/icon/BackIcon';

type RootStackParamList = {
  task: { id: number };
};
export default function TaskScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'task'>>();
  const { id } = route.params;

  const [task, setTask] = useState<Task | null>(null);
  const [editedTask, setEditedTask] = useState<Omit<Task, 'id'>>({
    title: '',
    description: '',
    priority: 'low',
    status: 'to do',
  });

  useEffect(() => {
    const fetchTask = async () => {
      const all = await tasksManager.getAll();
      const found = all.find((t) => t.id === id) || null;
      setTask(found);
      if (found) {
        setEditedTask({
          title: found.title,
          description: found.description,
          priority: found.priority,
          status: found.status,
        });
      }
    };
    fetchTask();
  }, [id]);

  const handleDelete = async () => {
    if (!task) return;
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await tasksManager.remove(task.id);
          navigation.goBack();
        },
      },
    ]);
  };

  const markAsDone = async () => {
    if (!task) return;
    const newStatus = task.status === 'done' ? 'to do' : 'done';
    const updated = await tasksManager.update(task.id, { status: newStatus });
    const updatedTask = updated.find(t => t.id === task.id) || null;
    setTask(updatedTask);
    if (updatedTask) {
      setEditedTask(prev => ({ ...prev, status: updatedTask.status }));
    }
  };

  const handleSaveEdit = async () => {
    if (!task) return;
    if (!editedTask.title.trim()) {
      Alert.alert('Error', 'Please enter a task title');
      return;
    }
    const updated = await tasksManager.update(task.id, editedTask);
    const updatedTask = updated.find(t => t.id === task.id) || null;
    setTask(updatedTask);
    Alert.alert('Saved', 'Task updated successfully');
  };

  if (!task) {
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
            <Text style={styles.emptyText}>There is no task.</Text>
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
                    backgroundColor: backColorStatus[editedTask.status],
                    color: '#FFF',
                    alignSelf: 'flex-start',
                  },
                ]}
              >
                {editedTask.status.toUpperCase()}
              </Text>

              {/* Checkbox */}
              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={markAsDone}
              >
                <View style={[styles.checkbox, editedTask.status === 'done' && styles.checkboxChecked]}>
                  {editedTask.status === 'done' && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.checkboxLabel}>Done</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.infoBlock}>
              <Text style={styles.label}>Title</Text>
              <TextInput
                style={styles.input}
                value={editedTask.title}
                onChangeText={(text) =>
                  setEditedTask((prev) => ({ ...prev, title: text }))
                }
                placeholder="Enter title"
                placeholderTextColor="rgba(0,0,0,0.4)"
              />
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.inputBig]}
                multiline
                value={editedTask.description}
                onChangeText={(text) =>
                  setEditedTask((prev) => ({ ...prev, description: text }))
                }
                placeholder="Enter description"
                placeholderTextColor="rgba(0,0,0,0.4)"
              />
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.label}>Priority</Text>
              <View style={styles.priorityRow}>
                {(['low', 'medium', 'high'] as Priority[]).map((level) => (
                  <TouchableOpacity
                    key={level}
                    style={[
                      styles.priorityBtn,
                      editedTask.priority === level && styles.activePriority,
                    ]}
                    onPress={() =>
                      setEditedTask((prev) => ({ ...prev, priority: level }))
                    }
                  >
                    <Text
                      style={[
                        styles.priorityText,
                        editedTask.priority === level &&
                          styles.activePriorityText,
                      ]}
                    >
                      {level.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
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
                <Text style={[styles.btnText, styles.btnDeleteTxt]}>Delete Task</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          <BottomFloatingMenu />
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
  title: {
    fontSize: 24,
    lineHeight: 32,
    color: '#FFF',
    fontFamily: 'Roboto',
    fontWeight: 'bold',
    marginBottom: 16,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  infoBlock: {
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
  editBtn: {
    backgroundColor: 'rgba(0, 82, 138, 1)',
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
  priorityRow: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
  },
  priorityBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFF',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  activePriority: {
    backgroundColor: '#FFF',
  },
  priorityText: {
    fontFamily: 'Roboto',
    color: '#FFF',
    fontSize: 15,
  },
  activePriorityText: {
    color: '#0a0849',
  },
});
