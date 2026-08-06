import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';

type Props = NativeStackScreenProps<RootStackParamList, 'ParkingReserve'>;

export function ParkingReserveScreen({navigation, route}: Props) {
  const {reserveParking} = useApp();
  const [startDate, setStartDate] = useState('05.08.2026');
  const [startTime, setStartTime] = useState('09:00');
  const [endDate, setEndDate] = useState('05.08.2026');
  const [endTime, setEndTime] = useState('19:00');

  const handleReserve = () => {
    const reservation = reserveParking({
      spot: route.params.spot,
      level: route.params.level,
      startDate: '2026-08-05',
      startTime,
      endDate: '2026-08-05',
      endTime,
    });
    navigation.replace('ParkingSuccess', {reservationId: reservation.id});
  };

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>
      <Text style={styles.title}>Reserve Parking</Text>
      <View style={styles.spotCard}>
        <Text style={styles.spot}>🚗 Space {route.params.spot}</Text>
        <Text style={styles.level}>Level {route.params.level} · Standard</Text>
      </View>
      <Text style={styles.label}>Start Date</Text>
      <TextInput value={startDate} onChangeText={setStartDate} style={styles.input} />
      <Text style={styles.label}>Start Time</Text>
      <TextInput value={startTime} onChangeText={setStartTime} style={styles.input} />
      <Text style={styles.label}>End Date</Text>
      <TextInput value={endDate} onChangeText={setEndDate} style={styles.input} />
      <Text style={styles.label}>End Time</Text>
      <TextInput value={endTime} onChangeText={setEndTime} style={styles.input} />
      <Pressable style={styles.button} onPress={handleReserve}>
        <Text style={styles.buttonText}>Confirm Reservation</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: {color: theme.colors.blue, fontWeight: '600', fontSize: moderateScale(16)},
  title: {color: '#fff', fontSize: moderateScale(30), fontWeight: '800'},
  spotCard: {backgroundColor: '#121b2b', borderRadius: 18, borderWidth: 1, borderColor: theme.colors.line, padding: scale(16)},
  spot: {color: '#fff', fontSize: moderateScale(24), fontWeight: '800'},
  level: {color: '#8a96a8', marginTop: verticalScale(6)},
  label: {color: '#fff', fontSize: moderateScale(18), fontWeight: '700'},
  input: {backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 16, paddingHorizontal: scale(16), paddingVertical: verticalScale(16), color: '#fff', fontSize: moderateScale(16)},
  button: {backgroundColor: theme.colors.blue, borderRadius: 18, alignItems: 'center', paddingVertical: verticalScale(17)},
  buttonText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(16)},
});
