import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  ImageBackground,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HeaderComponent from '../components/HeaderComponent';
import BottomFloatingMenu from '../components/BottomFloatingMenu';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { backColorPriority, backColorStatus, Task } from '../types';
import { PackStackParamList } from '../navigation/PackStack';
import { tasksManager } from '../tasksManager';

type NavigationProp = NativeStackNavigationProp<PackStackParamList, 'pack'>;

export default function PackScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [tasks, setTasks] = useState<Task[] | null>(null);

  useFocusEffect(
    useCallback(() => {
      const loadTasks = async () => {
        const all = await tasksManager.getAll();
        setTasks(all);
      };
      loadTasks();
    }, [])
  );

  return (
    <ImageBackground
      source={require('@assets/images/bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeContainer}>
          <HeaderComponent
            title="Pack"
            showAddBtn={true}
            onAddPress={() => navigation.navigate('newTask')}
          />
          
          {(!tasks || tasks.length === 0) ? (
            <View style={styles.noTasksBlock}>
              <Text style={styles.noTasksTitle}>No tasks assigned</Text>
              <Text style={styles.desc}>
                It looks like you don’t have any tasks assigned right now.
                Don’t worry, this space will be updated as new tasks become available.
              </Text>
            </View>
          ) : (
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={styles.tasks}
            >
              {tasks.map((task) => (
                <TouchableOpacity
                  key={task.id}
                  style={styles.task}
                  onPress={() => navigation.navigate('task', { id: task.id })}
                >
                  <View style={styles.details}>
                    <Text
                      style={[styles.priority, { backgroundColor: backColorPriority[task.priority] }]}
                    >
                      {task.priority} priority
                    </Text>
                    <Text
                      style={[styles.status, { backgroundColor: backColorStatus[task.status] }]}
                    >
                      {task.status === 'to do' ? 'In progress' : 'Done'}
                    </Text>
                  </View>

                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <Text numberOfLines={3} style={styles.taskDesc}>
                    {task.description}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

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

  noTasksBlock: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'rgba(0, 0, 0, 0.3)',
    // backgroundColor: 'rgba(85, 85, 255, 0.25)',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 100,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#FFF',
    padding: 24,
  },
  img: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  noTasksTitle: {
    fontSize: 18,
    color: '#FFF',
    fontFamily: 'Roboto',
    marginBottom: 10,
  },
  desc: {
    textAlign: 'center',
    color: '#FFF',
    lineHeight: 22,
    fontFamily: 'Roboto',
    fontSize: 15,
    opacity: 0.9,
  },

  tasks: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
		padding: 16,
    marginHorizontal: 20,
		gap: 8,
    marginTop: 10,
    marginBottom: 100,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFF'
  },
  task: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E9E9E9',
    padding: 16,
    marginBottom: 16,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priority: {
    fontSize: 13,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    color: '#FFF',
    fontFamily: 'Roboto',
  },
  status: {
    fontSize: 13,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    color: '#FFF',
    fontFamily: 'Roboto',
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Roboto',
    color: '#000',
    marginBottom: 4,
  },
  taskDesc: {
    fontSize: 14,
    color: 'rgba(125, 103, 95, 1)',
    fontFamily: 'Roboto',
    lineHeight: 20,
  },
});
