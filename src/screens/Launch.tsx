import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  onFinish: () => void;
};

export default function LaunchScreen({ onFinish }: Props) {

  const handleGetStarted = async () => {
    await AsyncStorage.setItem('wasOnLaunch', 'true');
    onFinish();
  };

  return (
    <ImageBackground
      source={require('@assets/images/launch-bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeContainer}>

          <View style={styles.content}>
            <Text style={styles.description}>
              Every journey begins with a single step. Plan your adventures, mark your routes, pack your essentials, and explore without limits.
            </Text>

            <View style={styles.btnCover}>
              <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
                <Image
                  source={require('@assets/images/button-bg.png')}
                  style={styles.buttonBg}
                  resizeMode='cover'
                />
                <Text style={styles.buttonTextStart}>Start the journey</Text>
              </TouchableOpacity>
            </View>
          </View>

        </SafeAreaView>
      </SafeAreaProvider>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  background: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
    backgroundColor: '#0a0849',
  },

  content: {
    paddingHorizontal: 28,
    paddingBottom: 50,
  },

  description: {
    fontSize: 16,
    color: '#d9d9d9',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 36,
    paddingHorizontal: 12,
    fontFamily: 'Roboto',
    fontWeight: '500',
    opacity: 0.9,
  },

  btnCover: {

  },

  buttonBg: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },  
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    overflow: 'hidden',
  },

  buttonTextStart: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    textTransform: 'uppercase',
    fontFamily: 'Roboto',
    textAlign: 'center',
    letterSpacing: 1.5,
    paddingVertical: 16,

    shadowColor: 'rgba(0, 0, 0, 0.45)',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 5,
  },
});

