import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  ImageBackground,
  Text,
  ScrollView,
  View,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HeaderComponent from '../components/HeaderComponent';
import BottomFloatingMenu from '../components/BottomFloatingMenu';
import { FishingTrip, backColorStatus } from '../types';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/HomeStack';
import { fishingManager } from '../fishingManager';
import { BackIcon } from '../components/icon/BackIcon';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'allTrips'>;

export default function AllTripsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [trips, setTrips] = useState<FishingTrip[] | null>(null);

  useFocusEffect(
    useCallback(() => {
      const loadTrips = async () => {
        const all = await fishingManager.getAllTrips();
        // Show only trips that are planned (status === 'planned')
        const activeTrips = all.filter(trip => trip.status === 'planned');
        setTrips(activeTrips);
      };
      loadTrips();
    }, [])
  );

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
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
						<Text style={styles.btnBackText}>Go back</Text>
					</TouchableOpacity>
          
          {(!trips || trips.length === 0) ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No Fishing Planned</Text>
              <Text style={styles.emptySub}>
                Plan your first ice fishing trip to get started. Check the safety checklist and mark your locations.
              </Text>
            </View>
          ) : (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.tripsContainer}
            >
              {trips.map((trip) => (
                <TouchableOpacity
                  key={trip.id}
                  style={styles.card}
                  onPress={() => navigation.navigate('trip', { id: trip.id })}
                >
                  <View style={styles.cardHeader}>
                    <Text style={styles.title}>{trip.title}</Text>
                    <TouchableOpacity style={styles.editBtn}>
                      <Text style={styles.title}>✎</Text>
                    </TouchableOpacity>
                  </View>
                  
                  <View style={styles.row}>
                    <Text style={styles.city}>{trip.location}</Text>
                  </View>
                  
                  <Text style={styles.dates}>
                    {formatDate(trip.startDate)} → {formatDate(trip.endDate)}
                  </Text>
                  
                  {trip.iceThickness && (
                    <Text style={styles.airports}>
                      Ice: {trip.iceThickness} cm
                    </Text>
                  )}
                  
                  {trip.catches.length > 0 && (
                    <Text style={styles.airports}>
                      Catches: {trip.catches.length}
                    </Text>
                  )}
                  
                  <View style={[styles.row, { justifyContent: 'space-between', marginTop: 8 }]}>
                    <Text
                      style={[styles.status, { backgroundColor: backColorStatus[trip.status] }]}
                    >
                      {trip.status === 'planned' ? 'Planned' : 'Completed'}
                    </Text>
                    <Text style={styles.times}>
                      Risk: {trip.riskLevel}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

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

  btnBack: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
		marginTop: 10,
    marginLeft: 20,
	},
	btnBackText: {
		color: '#FFF',
		fontSize: 18,
		fontFamily: 'Roboto',
	},

  tripsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 120,
    paddingTop: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '700',
    fontFamily: 'Roboto',
    textAlign: 'center',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  emptySub: {
    fontSize: 15,
    color: '#d9d9d9',
    fontFamily: 'Roboto',
    textAlign: 'center',
    opacity: 0.8,
  },
  card: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 4,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  editBtn: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    color: '#ac0020ff',
    fontWeight: '800',
    fontFamily: 'Roboto',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  city: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Roboto',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  dates: {
    fontSize: 14,
    color: '#d9d9d9',
    fontFamily: 'Roboto',
    marginTop: 2,
  },
  times: {
    fontSize: 13,
    color: '#c5c5c5',
    fontFamily: 'Roboto',
    marginTop: 2,
  },
  airports: {
    fontSize: 12,
    color: '#a5a5a5',
    fontFamily: 'Roboto',
    marginTop: 4,
    fontStyle: 'italic',
  },
  status: {
    fontSize: 13,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    color: '#FFF',
    fontFamily: 'Roboto',
  },
});

