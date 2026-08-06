import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {Screen} from '../../components/Screen';
import {ActionIcon} from '../../components/Icons';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';
import {useApp} from '../../contexts/AppContext';

type Props = NativeStackScreenProps<RootStackParamList, 'EventSuccess'>;

export function EventSuccessScreen({navigation, route}: Props) {
  const {eventReservations, catalogs} = useApp();
  const reservation = eventReservations.find(item => item.id === route.params.reservationId);
  const event = catalogs.events.find(item => item.id === reservation?.eventId) || catalogs.events[0];

  return (
    <Screen scroll={false} contentStyle={styles.content}>
      <View style={styles.iconWrap}>
        <ActionIcon name="check" color={theme.colors.blue} />
      </View>
      <Text style={styles.title}>Reservation Confirmed!</Text>
      <Text style={styles.subtitle}>We look forward to seeing you at this event.</Text>
      <View style={styles.card}>
        <View style={styles.row}><Text style={styles.label}>Reservation No.</Text><Text style={styles.value}>{reservation?.id}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Event</Text><Text style={styles.value}>{event.title}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Date & Time</Text><Text style={styles.value}>{event.dateLabel}, {event.time}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Location</Text><Text style={styles.value}>{event.location}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Status</Text><Text style={[styles.value, {color: '#18c67f'}]}>Confirmed</Text></View>
      </View>
      <View style={styles.actions}>
        <Pressable style={styles.secondary} onPress={() => navigation.replace('Tabs', {screen: 'Events'})}>
          <Text style={styles.secondaryText}>Cancel</Text>
        </Pressable>
        <Pressable style={styles.primary} onPress={() => navigation.replace('Tabs', {screen: 'Events'})}>
          <Text style={styles.primaryText}>Done</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {flexGrow: 1, justifyContent: 'center'},
  iconWrap: {alignItems: 'center', marginBottom: verticalScale(24)},
  title: {color: '#fff', fontSize: moderateScale(30), fontWeight: '800', textAlign: 'center'},
  subtitle: {color: '#8e9aac', textAlign: 'center', marginTop: verticalScale(10)},
  card: {backgroundColor: '#121b2b', borderRadius: 20, borderWidth: 1, borderColor: theme.colors.line, padding: scale(16), marginTop: verticalScale(26)},
  row: {flexDirection: 'row', justifyContent: 'space-between', marginTop: verticalScale(12)},
  label: {color: '#76839a'},
  value: {color: '#fff', fontWeight: '700', maxWidth: '55%', textAlign: 'right'},
  actions: {flexDirection: 'row', gap: scale(10), marginTop: verticalScale(24)},
  secondary: {flex: 1, borderWidth: 1, borderColor: theme.colors.line, borderRadius: 16, alignItems: 'center', paddingVertical: verticalScale(16)},
  secondaryText: {color: '#d6dcea', fontWeight: '700'},
  primary: {flex: 1, backgroundColor: theme.colors.blue, borderRadius: 16, alignItems: 'center', paddingVertical: verticalScale(16)},
  primaryText: {color: '#fff', fontWeight: '800'},
});
