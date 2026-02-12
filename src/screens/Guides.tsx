import React from 'react';
import {
  StyleSheet,
  ImageBackground,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  View
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HeaderComponent from '../components/HeaderComponent';
import BottomFloatingMenu from '../components/BottomFloatingMenu';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { guidesImages, guidesList } from '../data';
import { Guide } from '../types';
import { SosIcon } from '../components/icon/SosIcon';
import { GuidesStackParamList } from '../navigation/GuidesStack';
import { BlurView } from "@react-native-community/blur";

type NavigationProp = NativeStackNavigationProp<GuidesStackParamList>;

export default function GuidesScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <ImageBackground
      source={require('@assets/images/bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeContainer}>
          <HeaderComponent
            title="Coaching"
            showAddBtn={false}
          />
          
          <ScrollView
            style={styles.blockList}
            contentContainerStyle={{gap: 20}}
            showsVerticalScrollIndicator={false}
          >
            <TouchableOpacity 
              style={[styles.guide, styles.survivalCard]} 
              onPress={() => navigation.navigate('survival')}
            >
              <View style={styles.survivalContent}>
                <View style={styles.survivalHead}>
                  <View style={styles.survivalIconContainer}>
                    <SosIcon />
                  </View>
                  <Text style={styles.survivalTitle}>Ice Survival Guide</Text>
                </View>
                
                <View style={styles.survivalText}>
                  <Text style={styles.survivalDesc}>
                    Critical safety information for ice fishing emergencies. Learn what to do if you fall through ice, how to recognize unsafe conditions, and emergency procedures.
                  </Text>
                </View>
                <Text style={styles.learnMoreText}>View →</Text>
              </View>
            </TouchableOpacity>

            { guidesList.map((item: Guide, index: number) => (
              <TouchableOpacity key={index} style={styles.guide} onPress={() => navigation.navigate('guide', { id: item.id })}>
                <View style={styles.titleBlock}>
                  <Image source={guidesImages[item.img]} style={styles.image} />
                  <View style={styles.titleContainer}>
                    <BlurView
                      blurType="light"
                      blurAmount={1}
                      reducedTransparencyFallbackColor="white"
                      style={styles.absolute}
                    />
                    <Text style={styles.title}>{item.title}</Text>
                  </View>
                  
                </View>
                <View style={styles.infoTextCover}>  
                  <Text style={styles.desc}>{item.desc}</Text>
                  <Text style={styles.learnMore}>Learn more →</Text>
                </View>
                <View style={styles.tags}>
                  {item.tags.map((tag, index) => (
                    <Text key={index} style={styles.tag}>{tag}</Text>
                  ))}
                </View>
              </TouchableOpacity>
            ))}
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

  absolute: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },

  blockList: {
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 100,
    borderRadius: 4,
  },
	guide: {
    borderRadius: 4,
    borderWidth: 1,
    backgroundColor: '#FFF',
    borderColor: '#E9E9E9',
		gap: 8,
		flex: 1,
    overflow: 'hidden'
  },
	image: {
		width: '100%',
		height: 200,
		resizeMode: 'cover',
	},
	infoTextCover: {
    paddingHorizontal: 12
	},

  titleBlock: {
    position: 'relative'
  },
  titleContainer: {
    backgroundColor: 'rgba(85, 85, 255, 0.25)',
    paddingVertical: 20,
    paddingHorizontal: 12,
    width: '100%',		
    position: 'absolute',
    bottom: 0,
    borderTopRightRadius: 70,
    overflow: 'hidden'
  },
	title: {
    fontSize: 18,
    fontFamily: 'Roboto',
    fontWeight: '900',
    color: '#FFF',
	},
	desc: {
		lineHeight: 18,
		fontSize: 16,
    color: 'rgba(19, 37, 101, 1)',
    fontFamily: 'Roboto'
	},
  learnMore: {
    marginTop: 8,
    alignSelf: 'flex-end',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: 'rgba(85, 85, 255, 0.25)',
    color: 'rgba(19, 37, 101, 1)',
  },
	tags: {
		flexDirection: 'row',
    flexWrap: 'wrap',
		gap: 4,
    padding: 12
	},
	tag: {
		fontSize: 13,
		lineHeight: 18,
		paddingHorizontal: 12,
		paddingVertical: 4,
		borderRadius: 4,
		borderWidth: 1,
    backgroundColor: 'rgba(85, 85, 255, 0.15)',
		borderColor: 'rgba(85, 85, 255, 0.6)',
    color: 'rgba(19, 37, 101, 1)',
    fontFamily: 'Roboto'
	},
	survivalCard: {
		backgroundColor: 'rgba(253, 9, 54, 0.15)',
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 0,
		borderBottomColor: 'rgba(253, 9, 54, 0.5)',
    borderBottomWidth: 1,
		marginBottom: 20,
	},

	survivalContent: {
    gap: 10,
		alignItems: 'center',
		padding: 16,
	},
   survivalHead: {
     flexDirection: 'row',
     alignSelf: 'flex-start',
     alignItems: 'center'
   },
	survivalIconContainer: {
		width: 40,
		height: 40,
		marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
	},
	survivalText: {
		flex: 1,
	},
  learnMoreText: {
    color: '#FFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: '#ccc',
    alignSelf: 'flex-end'
  },
	survivalTitle: {
		fontSize: 18,
		fontFamily: 'Roboto',
		fontWeight: 'bold',
		marginBottom: 8,
		color: '#fff',
	},
	survivalDesc: {
		fontSize: 14,
		fontFamily: 'Roboto',
		color: 'rgba(255, 255, 255, 0.9)',
		lineHeight: 18,
	},
});
