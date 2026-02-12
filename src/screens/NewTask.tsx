import { useState } from 'react';
import {
	StyleSheet,
	TextInput,
	TouchableOpacity,
	Text,
	View,
	ImageBackground,
	Alert
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Task } from '../types';
import { useNavigation } from '@react-navigation/native';
import { tasksManager } from '../tasksManager';
import { BackIcon } from '../components/icon/BackIcon';
import LinearGradient from 'react-native-linear-gradient';

export default function NewTaskScreen() {
	const navigation = useNavigation();
	const [taskForm, setTaskForm] = useState<Omit<Task, 'id'>>({
		title: '',
		description: '',
		priority: 'low',
		status: 'to do',
	});

	const handleCreateNewTask = async () => {
		if (!taskForm.title.trim()) {
			Alert.alert('Error', 'Please enter a task title');
			return;
		}

		await tasksManager.add(taskForm);
		Alert.alert('Success', 'New task added!');
		navigation.goBack();
	};
	
	return (
		<ImageBackground
			source={require('@assets/images/bg.png')}
			style={styles.background}
			resizeMode="cover"
		>
			<SafeAreaProvider>
				<SafeAreaView style={styles.safeContainer}>
					<TouchableOpacity style={styles.btnBack} onPress={() => navigation.goBack()}>
						<BackIcon color="#FFF" />
						<Text style={styles.btnBackText}>Create new task</Text>
					</TouchableOpacity>

					<View style={styles.formCover}>
						<View style={styles.field}>
							<Text style={styles.label}>Task title</Text>
							<TextInput
								style={styles.input}
								value={taskForm.title}
								onChangeText={(title) => setTaskForm(prev => ({ ...prev, title }))}
								placeholder="Enter task title"
								placeholderTextColor="rgba(0,0,0,0.4)"
							/>
						</View>

						<View style={styles.field}>
							<Text style={styles.label}>Task description</Text>
							<TextInput
								multiline
								numberOfLines={5}
								maxLength={150}
								style={[styles.input, styles.inputBig]}
								value={taskForm.description}
								onChangeText={(description) => setTaskForm(prev => ({ ...prev, description }))}
								placeholder="Enter task description"
								placeholderTextColor="rgba(0,0,0,0.4)"
							/>
						</View>

						<View style={styles.field}>
							<Text style={styles.label}>Priority</Text>
							<View style={styles.priorities}>
								{['low', 'medium', 'high'].map((level) => (
									<TouchableOpacity
										key={level}
										onPress={() => setTaskForm({ ...taskForm, priority: level as 'low' | 'medium' | 'high' })}
										style={[
											styles.priority,
											taskForm.priority === level && styles.activePriority,
										]}
									>
										<Text
											style={[
												styles.priorityText,
												taskForm.priority === level && styles.activePriorityText,
											]}
										>
											{level.charAt(0).toUpperCase() + level.slice(1)}
										</Text>
									</TouchableOpacity>
								))}
							</View>
						</View>
					</View>

								
					<LinearGradient
						colors={['#E4EFF4', '#C5D1E0']}
						start={{ x: 0, y: 0 }}
						end={{ x: 1, y: 0 }}
						style={styles.btnCover}
					>
						<TouchableOpacity style={styles.btn} onPress={handleCreateNewTask}>
							<Text style={styles.btnText}>Add new task</Text>
						</TouchableOpacity>
					</LinearGradient>
					
				</SafeAreaView>
			</SafeAreaProvider>
		</ImageBackground>
	);
}

const styles = StyleSheet.create({
	safeContainer: {
		flex: 1,
		justifyContent: 'flex-start',
		paddingHorizontal: 20,
	},
	background: {
		flex: 1,
		width: '100%',
		backgroundColor: '#0a0849',
	},
	btnBack: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
		marginTop: 10,
		marginBottom: 30,
	},
	btnBackText: {
		color: '#FFF',
		fontSize: 18,
		fontFamily: 'Roboto',
	},
	formCover: {
		backgroundColor: 'rgba(255, 255, 255, 0.3)',
		borderRadius: 20,
		borderWidth: 1,
		borderColor: '#FFF',
		padding: 20,
		gap: 24,
		marginBottom: 40,
	},
	field: {
		gap: 10,
	},
	label: {
		fontFamily: 'Roboto',
		fontSize: 16,
		color: '#FFF',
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
		height: 120,
		textAlignVertical: 'top',
	},
	priorities: {
		flexDirection: 'row',
		gap: 10,
	},
	priority: {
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
		color: '#000',
	},
	btnCover: {
		borderRadius: 12,
		marginBottom: 50,
	},
	btn: {
		paddingVertical: 14,
		alignItems: 'center',
	},
	btnText: {
		fontFamily: 'Roboto',
		fontSize: 16,
		color: '#0a0849',
		fontWeight: 'bold',
		textTransform: 'uppercase',
	},
});
