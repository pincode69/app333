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
import { allAchievements, checkAchievements } from '../achievements';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'home'>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const rootNavigation = useNavigation<any>();
  const [trips, setTrips] = useState<FishingTrip[] | null>(null);
  const [unlockedAchievements, setUnlockedAchievements] = useState<Set<string>>(new Set());

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        const allTrips = await fishingManager.getAllTrips();
        const allLocations = await fishingManager.getAllLocations();
        setTrips(allTrips);
        const unlocked = checkAchievements(allTrips, allLocations);
        setUnlockedAchievements(unlocked);
      };
      loadData();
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
          <HeaderComponent
            title="Home"
            showAddBtn={true}
            onAddPress={() => navigation.navigate('newTrip')}
            showCoachingBtn={true}
            onCoachingPress={() => rootNavigation.navigate('guides')}
          />

          <View style={styles.achievementsSection}>
            <Text style={styles.achievementsTitle}>Achievements</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.achievementsList}
            >
              {allAchievements.map((achievement) => {
                const isUnlocked = unlockedAchievements.has(achievement.id);
                const IconComponent = achievement.IconComponent;
                return (
                  <ImageBackground
                    key={achievement.id}
                    source={require('@assets/images/4.jpg')}
                    style={[
                      styles.achievementCard,
                      isUnlocked ? styles.achievementUnlocked : styles.achievementLocked,
                    ]}
                    resizeMode="cover"
                    imageStyle={styles.achievementCardBackground}
                  >
                    <View
                      style={styles.absolute}
                    />

                    <View style={styles.achievementTitleContainer}>
                      <View style={styles.achievementIconWrapper}>
                        <IconComponent color={isUnlocked ? '#fff' : '#888'} />
                      </View>
                      <Text style={styles.achievementTitle} numberOfLines={2}>{achievement.title}</Text>
                    </View>
                    
                    <Text style={styles.achievementDesc}>
                      {achievement.description}
                    </Text>
                    <View style={styles.statusLabelContainer}>
                      <Text
                        style={[
                          styles.statusLabel,
                          isUnlocked ? styles.statusLabelComplete : styles.statusLabelIncomplete,
                        ]}
                      >
                        {isUnlocked ? 'Complete' : 'Not Complete'}
                      </Text>
                    </View>
                    {isUnlocked && (
                      <View style={styles.checkmark}>
                        <Text style={styles.checkmarkText}>✓</Text>
                      </View>
                    )}
                  </ImageBackground>
                );
              })}
            </ScrollView>
          </View>

          {(!trips || trips.length === 0) ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No Fishing Planned</Text>
              <Text style={styles.emptySub}>
                Plan your first ice fishing trip to get started. Check the safety checklist, mark your locations, and track your catches.
              </Text>
            </View>
          ) : (() => {
            const activeTrips = trips.filter(trip => trip.status === 'planned');
            return activeTrips.length > 0 ? (
              <View style={styles.tripsSection}>
                <View style={styles.tripsHeader}>
                  <Text style={styles.tripsSectionTitle}>Planned Trips</Text>
                  {activeTrips.length > 3 && (
                    <TouchableOpacity
                      onPress={() => navigation.navigate('allTrips')}
                      style={styles.seeAllBtn}
                    >
                      <Text style={styles.seeAllText}>See all →</Text>
                    </TouchableOpacity>
                  )}
                </View>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalTripsList}
                >
                  {activeTrips.slice(0, 3).map((trip) => (
                    <TouchableOpacity
                      key={trip.id}
                      style={styles.horizontalCard}
                      onPress={() => navigation.navigate('trip', { id: trip.id })}
                    >
                      <View style={styles.cardHeader}>
                        <Text style={styles.title} numberOfLines={1}>{trip.title}</Text>
                        <TouchableOpacity style={styles.editBtn}>
                          <Text style={styles.title}>✎</Text>
                        </TouchableOpacity>
                      </View>
                      
                      <View style={styles.row}>
                        <Text style={styles.city} numberOfLines={1}>{trip.location}</Text>
                      </View>
                      
                      <Text style={styles.dates}>
                        {formatDate(trip.startDate)} → {formatDate(trip.endDate)}
                      </Text>
                      
                      {trip.iceThickness && (
                        <Text style={styles.airports} numberOfLines={1}>
                          Ice: {trip.iceThickness} cm
                        </Text>
                      )}
                      
                      {trip.catches.length > 0 && (
                        <Text style={styles.airports} numberOfLines={1}>
                          Catches: {trip.catches.length}
                        </Text>
                      )}
                      
                      <View style={[styles.row, { justifyContent: 'space-between', marginTop: 8 }]}>
                        <Text
                          style={[styles.status, { backgroundColor: backColorStatus[trip.status] }]}
                        >
                          {trip.status === 'planned' ? 'Planned' : 'Completed'}
                        </Text>
                        <Text style={styles.times} numberOfLines={1}>
                          Risk: {trip.riskLevel}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            ) : null;
          })()}

          {trips && trips.filter(trip => trip.status === 'completed').length > 0 && (
            <View style={styles.finishedTripsSection}>
              <View style={styles.finishedTripsHeader}>
                <Text style={styles.finishedTripsTitle}>Fishing Journal</Text>
                {trips.filter(trip => trip.status === 'completed').length > 3 && (
                  <TouchableOpacity
                    onPress={() => navigation.navigate('finishedTrips')}
                    style={styles.seeAllBtn}
                  >
                    <Text style={styles.seeAllText}>See all →</Text>
                  </TouchableOpacity>
                )}
              </View>
              <View style={styles.finishedTripsList}>
                {trips
                  .filter(trip => trip.status === 'completed')
                  .slice(0, 3)
                  .map((trip) => (
                    <TouchableOpacity
                      key={trip.id}
                      style={styles.finishedCard}
                      onPress={() => navigation.navigate('trip', { id: trip.id })}
                    >
                      <View style={styles.finishedCardContent}>
                        <Text style={styles.finishedTitle} numberOfLines={1}>
                          {trip.title}
                        </Text>
                        <Text style={styles.finishedLocation} numberOfLines={1}>
                          {trip.location}
                        </Text>
                        <Text style={styles.finishedDate}>
                          {formatDate(trip.endDate)} • {trip.catches.length} catches
                        </Text>
                      </View>
                      <View style={styles.finishedBadge}>
                        <Text style={styles.finishedBadgeText}>✓</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
              </View>
            </View>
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

  tripsSection: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
  },
  tripsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  tripsSectionTitle: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '700',
    fontFamily: 'Roboto',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  seeAllBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  seeAllText: {
    fontSize: 14,
    color: '#ac0020ff',
    fontFamily: 'Roboto',
    fontWeight: '600',
  },
  tripsList: {
    gap: 16,
  },
  horizontalTripsList: {
    paddingLeft: 0,
    paddingRight: 24,
    gap: 16,
  },
  horizontalCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 6,
    width: 280,
    marginRight: 16,
  },
  tripsContainer: {
    paddingHorizontal: 24,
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
  arrow: {
    color: '#ac0020ff',
    fontSize: 18,
    marginHorizontal: 8,
    fontWeight: '700',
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
  achievementsSection: {
    marginTop: 10,
    marginBottom: 10,
    paddingHorizontal: 24,
  },
  achievementsTitle: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '800',
    fontFamily: 'Roboto',
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  achievementsList: {
    gap: 12,
    paddingRight: 24,
  },
  absolute: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)'
  },
  achievementCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 4,
    width: 160,
    borderWidth: 1,
    borderColor: '#fff',
    overflow: 'hidden',
  },
  achievementCardBackground: {
    // opacity: 0.8,
  },
  achievementUnlocked: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderColor: 'rgba(24, 120, 50, 0.5)',
  },
  achievementLocked: {
    // Opacity removed as requested
  },
  achievementTitleContainer: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    flexDirection: 'row',
    gap: 10,
    backgroundColor: 'rgba(85, 85, 255, 0.25)',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  achievementIconWrapper: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  achievementTitle: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '700',
    fontFamily: 'Roboto',
    flex: 1,
    flexShrink: 1,
  },
  achievementDesc: {
    fontSize: 12,
    color: '#fff',
    fontFamily: 'Roboto',
    paddingHorizontal: 8,
    paddingVertical: 4
    // textAlign: 'center',
    // lineHeight: 16,
    // backgroundColor: 'red'
  },
  // achievementDescLocked: {
    // color: '#a5a5a5',
  // },
  statusLabelContainer: {
    marginBottom: 8,
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 10,
    fontWeight: '700',
    fontFamily: 'Roboto',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusLabelComplete: {
    color: '#24c832',
    backgroundColor: 'rgba(36, 200, 50, 0.2)',
  },
  statusLabelIncomplete: {
    color: '#ccc',
    backgroundColor: 'rgba(136, 136, 136, 0.6)',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(24, 120, 50, 1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  finishedTripsSection: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
  },
  finishedTripsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  finishedTripsTitle: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '700',
    fontFamily: 'Roboto',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  finishedTripsList: {
    gap: 12,
  },
  finishedCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  finishedCardContent: {
    flex: 1,
    marginRight: 12,
  },
  finishedTitle: {
    fontSize: 16,
    color: '#ac0020ff',
    fontWeight: '700',
    fontFamily: 'Roboto',
    marginBottom: 4,
  },
  finishedLocation: {
    fontSize: 14,
    color: '#fff',
    fontFamily: 'Roboto',
    marginBottom: 4,
    textTransform: 'capitalize',
  },
  finishedDate: {
    fontSize: 12,
    color: '#d9d9d9',
    fontFamily: 'Roboto',
  },
  finishedBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: backColorStatus.completed,
    justifyContent: 'center',
    alignItems: 'center',
  },
  finishedBadgeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
