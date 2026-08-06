import React from 'react';
import {NavigationContainer, NavigatorScreenParams} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useApp} from '../contexts/AppContext';
import {LoaderScreen} from '../screens/loader/LoaderScreen';
import {OnboardingScreen} from '../screens/onboarding/OnboardingScreen';
import {TabNavigation} from './TabNavigation';
import {EventDetailsScreen} from '../screens/events/EventDetailsScreen';
import {EventReserveScreen} from '../screens/events/EventReserveScreen';
import {EventSuccessScreen} from '../screens/events/EventSuccessScreen';
import {DiningDetailsScreen} from '../screens/dining/DiningDetailsScreen';
import {OrderScreen} from '../screens/dining/OrderScreen';
import {OrderSuccessScreen} from '../screens/dining/OrderSuccessScreen';
import {ParkingReserveScreen} from '../screens/parking/ParkingReserveScreen';
import {ParkingSuccessScreen} from '../screens/parking/ParkingSuccessScreen';
import {BlogDetailsScreen} from '../screens/blog/BlogDetailsScreen';
import {NewRequestScreen} from '../screens/requests/NewRequestScreen';
import {RequestSuccessScreen} from '../screens/requests/RequestSuccessScreen';
import {TabParamList} from './TabNavigation';

export type RootStackParamList = {
  Loader: undefined;
  Onboarding: undefined;
  Tabs: NavigatorScreenParams<TabParamList> | undefined;
  NewRequest: {preselectedCategoryId?: string} | undefined;
  RequestSuccess: {requestId: string};
  EventDetails: {eventId: string};
  EventReserve: {eventId: string};
  EventSuccess: {reservationId: string};
  DiningDetails: {dishId: string};
  Order: undefined;
  OrderSuccess: {orderId: string};
  ParkingReserve: {spot: string; level: number};
  ParkingSuccess: {reservationId: string};
  BlogDetails: {postId: string};
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function MainNavigation() {
  useApp();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Loader"
        screenOptions={{headerShown: false, animation: 'fade'}}>
        <Stack.Screen name="Loader" component={LoaderScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Tabs" component={TabNavigation} />
        <Stack.Screen name="NewRequest" component={NewRequestScreen} />
        <Stack.Screen name="RequestSuccess" component={RequestSuccessScreen} />
        <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
        <Stack.Screen name="EventReserve" component={EventReserveScreen} />
        <Stack.Screen name="EventSuccess" component={EventSuccessScreen} />
        <Stack.Screen name="DiningDetails" component={DiningDetailsScreen} />
        <Stack.Screen name="Order" component={OrderScreen} />
        <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
        <Stack.Screen name="ParkingReserve" component={ParkingReserveScreen} />
        <Stack.Screen name="ParkingSuccess" component={ParkingSuccessScreen} />
        <Stack.Screen name="BlogDetails" component={BlogDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
