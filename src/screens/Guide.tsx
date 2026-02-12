import React from 'react';
import {
  StyleSheet,
  ImageBackground,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { GuidesStackParamList } from '../navigation/GuidesStack';
import { guideInfo, guidesImages, guidesList } from '../data';
import { Guide, GuideInfo } from '../types';
import { BackIcon } from '../components/icon/BackIcon';

export default function GuideScreen() {
  const route = useRoute<RouteProp<GuidesStackParamList, 'guide'>>();
  const navigation = useNavigation();

  const { id } = route.params;
  const guide = guidesList.find((item: Guide) => item.id === id);
  const guideText = guideInfo.find((item: GuideInfo) => item.guideID === id);

  if (!guide || !guideText) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeContainer}>
          <TouchableOpacity
            style={styles.back}
            onPress={() => navigation.goBack()}
          >
            <BackIcon color="#FFF" />
            <Text style={styles.backText}>Go Back</Text>
          </TouchableOpacity>
          <View style={styles.empty}>
            <Text style={styles.emptyText}>There is no article 😢</Text>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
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
          
          <TouchableOpacity
            style={styles.back}
            onPress={() => navigation.goBack()}
          >
            <BackIcon color="#FFF" />
            <Text style={styles.backText}>Go Back</Text>
          </TouchableOpacity>
          
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>{guide.title}</Text>

            <View style={styles.imgBlock}>
              { guide.img &&
                <Image source={ guidesImages[guide.img] } style={styles.image} />
              }
            </View>
            

            { guideText.text.map((item, index) => (
              <Text key={index} style={styles.textBlock}>{item}</Text>
            ))}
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
    padding: 16,
  },
  background: {
    flex: 1,
    width: '100%',
    backgroundColor: '#0a0849',
  },

  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#FFF',
    fontSize: 18,
    textAlign: 'center',
  },

  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingBottom: 30
  },
  backText: {
    color: '#FFF',
    fontSize: 18,
    fontFamily: 'Roboto',
  },

  title: {
    fontSize: 22,
    lineHeight: 32,
    fontWeight: 'bold',
    color: '#FFF',
    fontFamily: 'Roboto',
    marginBottom: 12
  },

  imgBlock: {
    borderRadius: 4,
    overflow: 'hidden',
    height: 250,
    borderColor: '#FFF',
    borderWidth: 1,
    marginBottom: 20
  },
  image: {
    width: '100%',
		height: 250,
		resizeMode: 'cover',
  },

  textBlock: {
    paddingBottom: 16,
    color: 'rgba(255, 255, 255, 1)',
    lineHeight: 26,
    fontSize: 16,
  },
});

