import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';

type Props = NativeStackScreenProps<RootStackParamList, 'ParkingSuccess'>;

export function ParkingSuccessScreen({navigation, route}: Props) {
  const {parkingReservations, deleteParking} = useApp();
  const reservation = parkingReservations.find(item => item.id === route.params.reservationId);

  return (
    <Screen scroll={false} contentStyle={styles.content}>
      <Text style={styles.icon}>🚗</Text>
      <Text style={styles.title}>Parking Reserved!</Text>
      <Text style={styles.subtitle}>Your parking space is secured</Text>
      <View style={styles.card}>
        <View style={styles.row}><Text style={styles.label}>Parking No.</Text><Text style={styles.value}>{reservation?.id}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Space</Text><Text style={styles.value}>{reservation?.spot}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Level</Text><Text style={styles.value}>Level {reservation?.level}</Text></View>
        <View style={styles.row}><Text style={styles.label}>From</Text><Text style={styles.value}>{reservation?.startDate} {reservation?.startTime}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Until</Text><Text style={styles.value}>{reservation?.endDate} {reservation?.endTime}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Status</Text><Text style={[styles.value, {color: '#18c67f'}]}>Active</Text></View>
      </View>
      <View style={styles.actions}>
        <Pressable
          style={styles.secondary}
          onPress={() =>
            reservation
              ? navigation.replace('ParkingReserve', {spot: reservation.spot, level: reservation.level})
              : navigation.replace('Tabs', {screen: 'Parking'})
          }>
          <Text style={styles.secondaryText}>Edit</Text>
        </Pressable>
        <Pressable
          style={[styles.secondary, styles.cancel]}
          onPress={() => {
            if (reservation) {
              deleteParking(reservation.id);
            }
            navigation.replace('Tabs', {screen: 'Parking'});
          }}>
          <Text style={styles.secondaryText}>Cancel</Text>
        </Pressable>
        <Pressable style={styles.primary} onPress={() => navigation.replace('Tabs', {screen: 'Parking'})}><Text style={styles.primaryText}>Done</Text></Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {flexGrow: 1, justifyContent: 'center'},
  icon: {textAlign: 'center', fontSize: moderateScale(38)},
  title: {color: '#fff', fontSize: moderateScale(30), fontWeight: '800', textAlign: 'center', marginTop: verticalScale(18)},
  subtitle: {color: '#8e9aac', textAlign: 'center', marginTop: verticalScale(10)},
  card: {backgroundColor: '#121b2b', borderRadius: 20, borderWidth: 1, borderColor: theme.colors.line, padding: scale(16), marginTop: verticalScale(26)},
  row: {flexDirection: 'row', justifyContent: 'space-between', marginTop: verticalScale(12)},
  label: {color: '#76839a'},
  value: {color: '#fff', fontWeight: '700', maxWidth: '55%', textAlign: 'right'},
  actions: {flexDirection: 'row', gap: scale(10), marginTop: verticalScale(24)},
  secondary: {flex: 1, borderWidth: 1, borderColor: theme.colors.line, borderRadius: 16, alignItems: 'center', paddingVertical: verticalScale(16)},
  cancel: {backgroundColor: 'rgba(109,39,53,0.35)'},
  secondaryText: {color: '#d6dcea', fontWeight: '700'},
  primary: {flex: 1, backgroundColor: theme.colors.blue, borderRadius: 16, alignItems: 'center', paddingVertical: verticalScale(16)},
  primaryText: {color: '#fff', fontWeight: '800'},
});
