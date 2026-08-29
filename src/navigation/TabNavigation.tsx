import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Platform, View} from 'react-native';
import {HomeScreen} from '../screens/home/HomeScreen';
import {RequestsScreen} from '../screens/requests/RequestsScreen';
import {EventsScreen} from '../screens/events/EventsScreen';
import {DiningScreen} from '../screens/dining/DiningScreen';
import {ParkingScreen} from '../screens/parking/ParkingScreen';
import {BlogScreen} from '../screens/blog/BlogScreen';
import {TabIcon} from '../components/Icons';
import {theme} from '../theme/theme';
import {moderateScale, verticalScale} from '../utils/layout';

export type TabParamList = {
  Home: undefined;
  Requests: undefined;
  Events: undefined;
  Dining: undefined;
  Parking: undefined;
  Blog: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export function TabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#070e1b',
          borderWidth: 1,
          borderColor: 'rgba(63,152,255,0.32)',
          height: 72,
          paddingTop: 10,
          paddingBottom: 10,
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: Platform.OS === 'android' ? 40 : 20,
          borderRadius: 26,
          elevation: 0,
          shadowColor: '#000',
          shadowOpacity: 0.22,
          shadowRadius: 18,
          shadowOffset: {width: 0, height: 10},
        },
        tabBarShowLabel: false,
        tabBarIcon: ({focused}) => (
          <View style={{marginTop: 2}}>
            <TabIcon name={route.name} active={focused} />
          </View>
        ),
        tabBarItemStyle: {
          paddingVertical: 4,
        },
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Requests" component={RequestsScreen} />
      <Tab.Screen name="Events" component={EventsScreen} />
      <Tab.Screen name="Dining" component={DiningScreen} />
      <Tab.Screen name="Parking" component={ParkingScreen} />
      <Tab.Screen name="Blog" component={BlogScreen} />
    </Tab.Navigator>
  );
}
