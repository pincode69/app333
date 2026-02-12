import { useState } from 'react';
import {
	StyleSheet,
	TextInput,
	TouchableOpacity,
	Text,
	View,
	ImageBackground,
	Alert,
	ScrollView,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { FishingTrip, SafetyChecklistItem, RiskLevel } from '../types';
import { useNavigation } from '@react-navigation/native';
import { fishingManager } from '../fishingManager';
import { SosIcon } from '../components/icon/SosIcon';
import { BackIcon } from '../components/icon/BackIcon';
import LinearGradient from 'react-native-linear-gradient';

const DEFAULT_SAFETY_CHECKLIST: Omit<SafetyChecklistItem, 'checked'>[] = [
	{ id: 'ice_thickness', title: 'Check ice thickness (minimum 4 inches)', required: true },
	{ id: 'weather_forecast', title: 'Check weather forecast', required: true },
	{ id: 'wind_temperature', title: 'Check wind and temperature', required: true },
	{ id: 'fishing_gear', title: 'Fishing rods and tackle', required: true },
	{ id: 'ice_auger', title: 'Ice auger', required: true },
	{ id: 'tip_ups', title: 'Tip-ups (if using)', required: false },
	{ id: 'thermos', title: 'Thermos with hot drink', required: false },
	{ id: 'spare_gloves', title: 'Spare gloves', required: false },
	{ id: 'first_aid', title: 'First aid kit', required: true },
	{ id: 'powerbank', title: 'Charged power bank', required: true },
	{ id: 'notify_family', title: 'Notify family about route and return time', required: true },
];

export default function NewTripScreen() {
	const navigation = useNavigation();
	const [tripForm, setTripForm] = useState<Omit<FishingTrip, 'id'>>({
		title: '',
		description: '',
		status: 'planned',
		location: '',
		startDate: new Date(),
		endDate: new Date(),
		riskLevel: 'low',
		safetyChecklist: DEFAULT_SAFETY_CHECKLIST.map(item => ({ ...item, checked: false })),
		catches: [],
	});

	const [startDateText, setStartDateText] = useState('');
	const [endDateText, setEndDateText] = useState('');
	const [iceThickness, setIceThickness] = useState('');
	const [temperature, setTemperature] = useState('');
	const [windSpeed, setWindSpeed] = useState('');
	const [weatherConditions, setWeatherConditions] = useState('');

	const toggleChecklistItem = (id: string) => {
		setTripForm(prev => ({
			...prev,
			safetyChecklist: prev.safetyChecklist.map(item =>
				item.id === id ? { ...item, checked: !item.checked } : item
			),
		}));
	};

	const parseDate = (dateString: string): Date | null => {
		if (!dateString.trim()) return null;
		const date = new Date(dateString);
		return isNaN(date.getTime()) ? null : date;
	};

	const calculateRiskLevel = (): RiskLevel => {
		const iceThicknessNum = parseFloat(iceThickness);
		const tempNum = parseFloat(temperature);
		const windNum = parseFloat(windSpeed);

		if (iceThicknessNum < 4 || tempNum < -20 || windNum > 30) {
			return 'high';
		}
		if (iceThicknessNum < 6 || tempNum < -10 || windNum > 20) {
			return 'medium';
		}
		return 'low';
	};

	const handleCreateNewTrip = async () => {
		if (!tripForm.title.trim()) {
			Alert.alert('Error', 'Please enter a trip title');
			return;
		}
		if (!tripForm.location.trim()) {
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

		const requiredItems = tripForm.safetyChecklist.filter(item => item.required);
		const uncheckedRequired = requiredItems.filter(item => !item.checked);
		if (uncheckedRequired.length > 0) {
			Alert.alert(
				'Safety Warning',
				`Please complete all required safety checklist items:\n${uncheckedRequired.map(item => `• ${item.title}`).join('\n')}`
			);
			return;
		}

		const riskLevel = calculateRiskLevel();
		const newTrip: Omit<FishingTrip, 'id'> = {
			...tripForm,
			startDate,
			endDate,
			riskLevel,
			iceThickness: iceThickness ? parseFloat(iceThickness) : undefined,
			weather: temperature || windSpeed || weatherConditions ? {
				temperature: temperature ? parseFloat(temperature) : 0,
				windSpeed: windSpeed ? parseFloat(windSpeed) : 0,
				conditions: weatherConditions || '',
			} : undefined,
		};

		if (riskLevel === 'high') {
			Alert.alert(
				'High Risk Warning',
				'This trip has been flagged as HIGH RISK due to conditions. Are you sure you want to proceed?',
				[
					{ text: 'Cancel', style: 'cancel' },
					{
						text: 'Proceed',
						style: 'destructive',
						onPress: async () => {
							await fishingManager.addTrip(newTrip);
							Alert.alert('Success', 'New fishing trip added!');
							navigation.goBack();
						},
					},
				]
			);
		} else {
			await fishingManager.addTrip(newTrip);
			Alert.alert('Success', 'New fishing trip added!');
			navigation.goBack();
		}
	};
	
	return (
		<ImageBackground
			source={require('@assets/images/bg.png')}
			style={styles.background}
			resizeMode="cover"
		>
			<SafeAreaProvider>
				<SafeAreaView style={styles.safeContainer}>
					<ScrollView showsVerticalScrollIndicator={false}>
						<TouchableOpacity style={styles.btnBack} onPress={() => navigation.goBack()}>
							<BackIcon color="#FFF" />
							<Text style={styles.btnBackText}>Go back</Text>
						</TouchableOpacity>

						<View style={styles.formCover}>
							<View style={styles.field}>
								<Text style={styles.label}>Trip Title</Text>
								<TextInput
									style={styles.input}
									value={tripForm.title}
									onChangeText={(title) => setTripForm(prev => ({ ...prev, title }))}
									placeholder="e.g., Lake Superior Ice Fishing"
									placeholderTextColor="rgba(0,0,0,0.4)"
								/>
							</View>

							<View style={styles.field}>
								<Text style={styles.label}>Location</Text>
								<TextInput
									style={styles.input}
									value={tripForm.location}
									onChangeText={(location) => setTripForm(prev => ({ ...prev, location }))}
									placeholder="Enter fishing location"
									placeholderTextColor="rgba(0,0,0,0.4)"
								/>
							</View>

							<View style={styles.field}>
								<Text style={styles.label}>Description</Text>
								<TextInput
									multiline
									numberOfLines={4}
									maxLength={300}
									style={[styles.input, styles.inputBig]}
									value={tripForm.description}
									onChangeText={(description) => setTripForm(prev => ({ ...prev, description }))}
									placeholder="Notes about this trip..."
									placeholderTextColor="rgba(0,0,0,0.4)"
								/>
							</View>

							<View style={styles.field}>
								<Text style={styles.label}>Start Date (YYYY-MM-DD)</Text>
								<TextInput
									style={styles.input}
									value={startDateText}
									onChangeText={setStartDateText}
									placeholder="2024-01-15"
									placeholderTextColor="rgba(0,0,0,0.4)"
								/>
							</View>

							<View style={styles.field}>
								<Text style={styles.label}>End Date (YYYY-MM-DD)</Text>
								<TextInput
									style={styles.input}
									value={endDateText}
									onChangeText={setEndDateText}
									placeholder="2024-01-15"
									placeholderTextColor="rgba(0,0,0,0.4)"
								/>
							</View>

							<View style={styles.field}>
								<Text style={styles.label}>Ice Thickness (cm)</Text>
								<TextInput
									style={styles.input}
									value={iceThickness}
									onChangeText={setIceThickness}
									placeholder="e.g., 8"
									placeholderTextColor="rgba(0,0,0,0.4)"
									keyboardType="numeric"
								/>
								<Text style={styles.hint}>Minimum safe: 4 inches (10 cm) for walking</Text>
							</View>

							<View style={styles.field}>
								<Text style={styles.label}>Temperature (°C)</Text>
								<TextInput
									style={styles.input}
									value={temperature}
									onChangeText={setTemperature}
									placeholder="e.g., -10"
									placeholderTextColor="rgba(0,0,0,0.4)"
									keyboardType="numeric"
								/>
							</View>

							<View style={styles.field}>
								<Text style={styles.label}>Wind Speed (km/h)</Text>
								<TextInput
									style={styles.input}
									value={windSpeed}
									onChangeText={setWindSpeed}
									placeholder="e.g., 15"
									placeholderTextColor="rgba(0,0,0,0.4)"
									keyboardType="numeric"
								/>
							</View>

							<View style={styles.field}>
								<Text style={styles.label}>Weather Conditions</Text>
								<TextInput
									style={styles.input}
									value={weatherConditions}
									onChangeText={setWeatherConditions}
									placeholder="e.g., Clear, Cloudy, Snow"
									placeholderTextColor="rgba(0,0,0,0.4)"
								/>
							</View>

							<View style={styles.field}>
								<Text style={styles.label}>Safety Checklist</Text>
								<Text style={styles.hint}>Required items must be checked before creating trip</Text>
								<View style={styles.checklist}>
									{tripForm.safetyChecklist.map((item) => (
										<TouchableOpacity
											key={item.id}
											style={styles.checklistItem}
											onPress={() => toggleChecklistItem(item.id)}
										>
											<View style={[styles.checkbox, item.checked && styles.checkboxChecked]}>
												{item.checked && <Text style={styles.checkmark}>✓</Text>}
											</View>
											<View style={styles.checklistText}>
												<Text style={[styles.checklistTitle, !item.checked && item.required && styles.required]}>
													{item.title}
												</Text>
												{item.required && (
													<Text style={styles.requiredLabel}>Required</Text>
												)}
											</View>
										</TouchableOpacity>
									))}
								</View>
							</View>

							<View style={styles.field}>
								<Text style={styles.label}>Risk Level</Text>
								<View style={styles.riskLevelContainer}>
									<Text style={styles.riskLevel}>
										{calculateRiskLevel().toUpperCase()}
									</Text>
									{calculateRiskLevel() === 'high' && (
										<View style={styles.riskIconContainer}>
											<SosIcon color="#ac0020ff" />
										</View>
									)}
								</View>
								<Text style={styles.hint}>
									Calculated based on ice thickness, temperature, and wind speed
								</Text>
							</View>
						</View>
						
						<LinearGradient
							colors={['#E4EFF4', '#C5D1E0']}
							start={{ x: 0, y: 0 }}
							end={{ x: 1, y: 0 }}
							style={styles.btnCover}
						>
							<TouchableOpacity style={styles.btn} onPress={handleCreateNewTrip}>
								<Text style={styles.btnText}>Create Fishing Trip</Text>
							</TouchableOpacity>
						</LinearGradient>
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
		fontWeight: '600',
	},
	hint: {
		fontFamily: 'Roboto',
		fontSize: 12,
		color: '#d9d9d9',
		marginTop: 4,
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
	checklist: {
		gap: 12,
		marginTop: 8,
	},
	checklistItem: {
		flexDirection: 'row',
		alignItems: 'flex-start',
		backgroundColor: 'rgba(255, 255, 255, 0.5)',
		padding: 12,
		borderRadius: 8,
	},
	checkbox: {
		width: 24,
		height: 24,
		borderRadius: 4,
		borderWidth: 2,
		borderColor: '#FFF',
		backgroundColor: 'rgba(255, 255, 255, 0.3)',
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 12,
		marginTop: 2,
	},
	checkboxChecked: {
		backgroundColor: '#24c832',
		borderColor: '#24c832',
	},
	checkmark: {
		color: '#FFF',
		fontSize: 16,
		fontWeight: 'bold',
	},
	checklistText: {
		flex: 1,
	},
	checklistTitle: {
		fontFamily: 'Roboto',
		fontSize: 14,
		color: '#FFF',
		marginBottom: 2,
	},
	required: {
		color: '#ac0020ff',
		fontWeight: '600',
	},
	requiredLabel: {
		fontFamily: 'Roboto',
		fontSize: 11,
		color: '#ac0020ff',
		fontStyle: 'italic',
	},
	riskLevelContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		marginTop: 4,
		gap: 8,
	},
	riskLevel: {
		fontFamily: 'Roboto',
		fontSize: 18,
		color: '#FFF',
		fontWeight: 'bold',
	},
	riskIconContainer: {
		width: 20,
		height: 20,
		justifyContent: 'center',
		alignItems: 'center',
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
