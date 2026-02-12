import React from 'react';
import {
  StyleSheet,
  ImageBackground,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import HeaderComponent from '../components/HeaderComponent';
import BottomFloatingMenu from '../components/BottomFloatingMenu';
import { SosIcon } from '../components/icon/SosIcon';
import { BackIcon } from '../components/icon/BackIcon';

type SurvivalSection = {
  id: string;
  title: string;
  icon: string;
  content: string[];
};

const survivalSections: SurvivalSection[] = [
  {
    id: 'ice_breakthrough',
    title: 'What to Do If You Fall Through Ice',
    icon: '🆘',
    content: [
      '1. Don\'t panic. Try to remain calm and control your breathing.',
      '2. Turn toward the direction you came from - that ice was strong enough to hold you.',
      '3. Place your hands and arms on the unbroken surface of the ice.',
      '4. Kick your feet to help lift your body onto the ice.',
      '5. Once on the ice, roll away from the hole - don\'t stand up immediately.',
      '6. Crawl on your belly until you\'re well away from the hole.',
      '7. Get to shelter immediately and remove wet clothing.',
      '8. Warm up gradually with dry clothes and warm drinks.',
      '9. Seek medical attention if you experience hypothermia symptoms.',
    ],
  },
  {
    id: 'ice_safety',
    title: 'How to Recognize Unsafe Ice',
    icon: 'sos',
    content: [
      'Thickness: Minimum 4 inches (10 cm) for walking, 5-7 inches for snowmobiles, 8-12 inches for small vehicles.',
      'Color: Clear, hard ice is strongest. White or cloudy ice contains air bubbles and is weaker.',
      'Structure: Avoid areas with cracks, flowing water, pressure ridges, or recent freeze/thaw cycles.',
      'Sound: Good ice makes a solid "thunk" sound when struck. Bad ice makes a hollow or cracking sound.',
      'Location: Ice near shore, inlets, outlets, and areas with current is often thinner.',
      'Temperature: Ice strength decreases as temperatures rise above freezing.',
      'Always test ice thickness with an auger every few steps in unfamiliar areas.',
      'Never fish alone - always have a partner who can help in emergencies.',
    ],
  },
  {
    id: 'drinking_water',
    title: 'Finding Drinking Water in Winter',
    icon: '💧',
    content: [
      'Melt snow or ice - never eat snow directly as it lowers body temperature.',
      'Boil melted snow/ice for at least 1 minute to kill bacteria and parasites.',
      'Use a portable water filter if available.',
      'Look for running water under ice - it\'s usually safer than still water.',
      'Carry a thermos with hot water - it can be used for drinking or melting more ice.',
      'Avoid drinking from lakes or ponds without treatment, especially near populated areas.',
      'Stay hydrated - dehydration increases risk of hypothermia.',
    ],
  },
  {
    id: 'navigation',
    title: 'How Not to Get Lost on Ice',
    icon: '🧭',
    content: [
      'Use landmarks on shore to maintain your bearings.',
      'Mark your path with visible markers or GPS waypoints.',
      'Carry a compass and know how to use it.',
      'Download offline maps before heading out.',
      'Use a GPS device or smartphone with offline maps.',
      'If visibility is poor, stay close to shore or use a rope to mark your path.',
      'Always inform someone of your location and expected return time.',
      'Carry a whistle or signaling device.',
      'If lost, stay put and signal for help rather than wandering.',
    ],
  },
  {
    id: 'fire',
    title: 'Starting a Fire on Snow',
    icon: '🔥',
    content: [
      'Build a platform of logs or rocks to keep fire off the snow.',
      'Use dry tinder - carry waterproof matches or a lighter.',
      'Collect dry wood from under trees or bring your own.',
      'Start with small twigs and gradually add larger pieces.',
      'Protect the fire from wind with a windbreak.',
      'Keep extra fuel and fire-starting materials in waterproof containers.',
      'Never leave a fire unattended and fully extinguish before leaving.',
    ],
  },
  {
    id: 'hypothermia',
    title: 'Preventing and Treating Hypothermia',
    icon: '🧊',
    content: [
      'Dress in layers - moisture-wicking base, insulating middle, waterproof outer layer.',
      'Keep head, hands, and feet warm - most heat loss occurs from extremities.',
      'Stay dry - wet clothing loses insulating properties quickly.',
      'Eat high-energy foods and stay hydrated.',
      'Take breaks in a warm shelter if available.',
      'Watch for signs: shivering, confusion, slurred speech, loss of coordination.',
      'If hypothermia occurs: remove wet clothing, warm gradually, seek medical help immediately.',
      'Never give alcohol to someone with hypothermia - it increases heat loss.',
    ],
  },
];

export default function SurvivalScreen() {
  const navigation = useNavigation();
  const [expandedSection, setExpandedSection] = React.useState<string | null>(null);

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id);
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
          
          <HeaderComponent
            title="Ice Survival"
            showAddBtn={false}
          />
          
          <ScrollView 
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            <Text style={styles.intro}>
              Critical safety information for ice fishing emergencies. Read and memorize these procedures before heading out on the ice.
            </Text>

            {survivalSections.map((section) => (
              <View key={section.id} style={styles.section}>
                <TouchableOpacity
                  style={styles.sectionHeader}
                  onPress={() => toggleSection(section.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.sectionIconContainer}>
                    {section.icon === 'sos' ? (
                      <SosIcon color="#FFF" />
                    ) : (
                      <Text style={styles.sectionIcon}>{section.icon}</Text>
                    )}
                  </View>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                  <Text style={styles.expandIcon}>
                    {expandedSection === section.id ? '▼' : '▶'}
                  </Text>
                </TouchableOpacity>

                {expandedSection === section.id && (
                  <View style={styles.sectionContent}>
                    {section.content.map((item, index) => (
                      <Text key={index} style={styles.contentItem}>
                        {item}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            ))}

            <View style={styles.warningBox}>
              <View style={styles.warningTitleContainer}>
                <View style={styles.warningIconContainer}>
                  <SosIcon color="#FFF" />
                </View>
                <Text style={styles.warningTitle}>Emergency Contacts</Text>
              </View>
              <Text style={styles.warningText}>
                Always carry a fully charged phone and inform someone of your location and expected return time. In emergencies, call local emergency services immediately.
              </Text>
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
  btnBack: {
    marginTop: 10,
    marginLeft: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  btnBackText: {
    color: '#FFF',
    fontSize: 18,
    fontFamily: 'Roboto',
  },
  scrollView: {
    flex: 1,
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 100,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  intro: {
    fontSize: 16,
    color: '#d9d9d9',
    fontFamily: 'Roboto',
    lineHeight: 24,
    marginBottom: 24,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  section: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    overflow: 'hidden',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  sectionIconContainer: {
    width: 24,
    height: 24,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionIcon: {
    fontSize: 24,
  },
  sectionTitle: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
    fontFamily: 'Roboto',
    fontWeight: '600',
  },
  expandIcon: {
    fontSize: 14,
    color: '#ac0020ff',
    marginLeft: 8,
  },
  sectionContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  contentItem: {
    fontSize: 14,
    color: '#d9d9d9',
    fontFamily: 'Roboto',
    lineHeight: 22,
    marginTop: 12,
    paddingLeft: 8,
  },
  warningBox: {
    backgroundColor: 'rgba(253, 9, 54, 0.2)',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: 'rgba(253, 9, 54, 0.5)',
  },
  warningTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  warningIconContainer: {
    marginRight: 8,
  },
  warningTitle: {
    fontSize: 18,
    color: '#fff',
    fontFamily: 'Roboto',
    fontWeight: 'bold',
  },
  warningText: {
    fontSize: 14,
    color: '#d9d9d9',
    fontFamily: 'Roboto',
    lineHeight: 20,
  },
});

