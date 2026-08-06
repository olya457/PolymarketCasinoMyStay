import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Text, View} from 'react-native';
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
          borderTopColor: 'rgba(255,255,255,0.06)',
          height: 82,
          paddingTop: 8,
        },
        tabBarLabel: ({focused}) => (
          <Text
            style={{
              color: focused ? theme.colors.blue : '#6f798c',
              fontSize: moderateScale(10),
              marginBottom: verticalScale(6),
            }}>
            {route.name}
          </Text>
        ),
        tabBarIcon: ({focused}) => (
          <View style={{marginTop: 6}}>
            <TabIcon name={route.name} active={focused} />
          </View>
        ),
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
