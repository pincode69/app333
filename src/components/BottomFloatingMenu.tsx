import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  Image
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MenuHomeIcon } from './icon/MenuHomeIcon';
import { MenuPackIcon } from './icon/MenuPackIcon';
import { MenuMapIcon } from './icon/MenuMapIcon';
import { MenuCatchesIcon } from './icon/MenuCatchesIcon';

type MenuItem = 'home' | 'pack' | 'map' | 'catches';
type RootStackParamList = {
  home: undefined;
  pack: undefined;
  map: undefined;
  catches: undefined;
};
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const icons: Record<MenuItem, React.ComponentType<{ color?: string }>> = {
  home: MenuHomeIcon,
  pack: MenuPackIcon,
  map: MenuMapIcon,
  catches: MenuCatchesIcon,
};

export default function BottomFloatingMenu() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp<RootStackParamList>>();
  const isActive = (item: MenuItem) => route.name === item;

  const handlePress = (item: MenuItem) => {
    if (!isActive(item)) navigation.navigate(item);
  };

  const menuItems = (Object.keys(icons) as MenuItem[])

  return (
    <View style={styles.container}>
      <Image
        source={require('@assets/images/menu-bg.png')}
        style={styles.bg}
        resizeMode='cover'
      />
      <View style={styles.menu}>
        {menuItems.map((item) => {
          const IconComponent = icons[item];
          const active = isActive(item);

          return (
            <TouchableOpacity
              key={item}
              onPress={() => handlePress(item)}
              style={[styles.menuItem, isActive(item) && styles.menuItemActive]}
              activeOpacity={0.8}
            >
              <View style={[styles.img, isActive(item) ? styles.iconActive : styles.imgItem]}>
                <IconComponent color={active ? '#ac0020ff' : '#FFF'} />
              </View>
              <Text style={[styles.link, isActive(item) && styles.linkActive]}>
                {item === 'home' ? 'Fishing' : item === 'catches' ? 'Catches' : item}
              </Text>
            </TouchableOpacity>
          )
      })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    height: 80,
    marginHorizontal: 20,
    zIndex: 100,
    overflow: 'hidden'
  },
  bg: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  menu: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  menuItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  menuItemActive: {
  },
  imgItem: {

  },
  img: {

  },
  iconActive: {
    shadowColor: '#FFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 5,
  },

  link: {
    color: '#FFF',
    textTransform: 'uppercase',
    fontWeight: '400',
    fontSize: 12,
    paddingTop: 4,
    fontFamily: 'Roboto'
  },
  linkActive: {
    color: '#FFF',
    fontWeight: '800'

  }
});
