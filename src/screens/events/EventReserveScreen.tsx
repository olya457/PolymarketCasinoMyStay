import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';

type Props = NativeStackScreenProps<RootStackParamList, 'EventReserve'>;

export function EventReserveScreen({navigation, route}: Props) {
  const {catalogs, roomNumber, reserveEvent} = useApp();
  const event = catalogs.events.find(item => item.id === route.params.eventId) || catalogs.events[0];
  const [room, setRoom] = useState(roomNumber);
  const [guests, setGuests] = useState(1);
  const [notes, setNotes] = useState('');

  const handleReserve = () => {
    const reservation = reserveEvent({
      eventId: event.id,
      guests,
      notes,
      roomNumber: room,
    });
    navigation.replace('EventSuccess', {reservationId: reservation.id});
  };

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>
      <View style={styles.headerCard}>
        <Text style={styles.eventTitle}>{event.title}</Text>
        <Text style={styles.eventMeta}>{event.dateLabel} · {event.time} · {event.location}</Text>
      </View>
      <Text style={styles.title}>Reserve Your Seat</Text>
      <Text style={styles.label}>Room Number</Text>
      <TextInput value={room} onChangeText={setRoom} style={styles.input} placeholder="2847" placeholderTextColor="#68788f" />
      <Text style={styles.label}>Number of Guests</Text>
      <View style={styles.counter}>
        <Pressable style={styles.counterButton} onPress={() => setGuests(value => Math.max(1, value - 1))}>
          <Text style={styles.counterButtonText}>−</Text>
        </Pressable>
        <Text style={styles.counterValue}>{guests}</Text>
        <Pressable style={styles.counterButton} onPress={() => setGuests(value => value + 1)}>
          <Text style={styles.counterButtonText}>+</Text>
        </Pressable>
      </View>
      <Text style={styles.label}>Special Notes (optional)</Text>
      <TextInput
        value={notes}
        onChangeText={setNotes}
        style={[styles.input, styles.notes]}
        placeholder="Dietary restrictions, accessibility needs..."
        placeholderTextColor="#68788f"
        multiline
      />
      <View style={styles.summary}>
        <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Guests</Text><Text style={styles.summaryValue}>{guests}</Text></View>
        <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Charged to room</Text><Text style={styles.summaryValue}>Room {room}</Text></View>
      </View>
      <Pressable style={styles.button} onPress={handleReserve}>
        <Text style={styles.buttonText}>Confirm Reservation</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: {color: theme.colors.blue, fontWeight: '600', fontSize: moderateScale(16)},
  headerCard: {height: verticalScale(100), borderRadius: 22, overflow: 'hidden', justifyContent: 'flex-end', padding: scale(16), backgroundColor: '#1a2235'},
  eventTitle: {color: '#fff', fontSize: moderateScale(24), fontWeight: '800'},
  eventMeta: {color: '#c9d2de', marginTop: verticalScale(4)},
  title: {color: '#fff', fontSize: moderateScale(28), fontWeight: '800'},
  label: {color: '#fff', fontSize: moderateScale(18), fontWeight: '700'},
  input: {backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 16, paddingHorizontal: scale(16), paddingVertical: verticalScale(16), color: '#fff', fontSize: moderateScale(16)},
  counter: {backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 18, padding: scale(14), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  counterButton: {width: 36, height: 36, borderRadius: 999, backgroundColor: '#1e3554', alignItems: 'center', justifyContent: 'center'},
  counterButtonText: {color: '#82c0ff', fontSize: moderateScale(22), fontWeight: '700'},
  counterValue: {color: '#fff', fontSize: moderateScale(22), fontWeight: '800'},
  notes: {minHeight: verticalScale(108), textAlignVertical: 'top'},
  summary: {backgroundColor: '#121b2b', borderRadius: 18, borderWidth: 1, borderColor: theme.colors.line, padding: scale(16)},
  summaryRow: {flexDirection: 'row', justifyContent: 'space-between', marginTop: verticalScale(12)},
  summaryLabel: {color: '#7d8aa2'},
  summaryValue: {color: '#fff', fontWeight: '700'},
  button: {backgroundColor: theme.colors.blue, borderRadius: 18, alignItems: 'center', paddingVertical: verticalScale(17)},
  buttonText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(16)},
});
