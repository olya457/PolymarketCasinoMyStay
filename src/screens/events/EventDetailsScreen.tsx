import React from 'react';
import {ImageBackground, Pressable, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';

type Props = NativeStackScreenProps<RootStackParamList, 'EventDetails'>;

export function EventDetailsScreen({navigation, route}: Props) {
  const {catalogs} = useApp();
  const event = catalogs.events.find(item => item.id === route.params.eventId) || catalogs.events[0];

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>
      <ImageBackground source={event.image} style={styles.image} imageStyle={styles.imageStyle}>
        <View style={styles.tag}><Text style={styles.tagText}>{event.tag}</Text></View>
      </ImageBackground>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.description}>{event.description}</Text>
      <View style={styles.infoGrid}>
        {[
          ['Date', event.dateLabel],
          ['Time', event.time],
          ['Duration', event.duration],
          ['Dress Code', event.dressCode],
        ].map(item => (
          <View key={item[0]} style={styles.infoCard}>
            <Text style={styles.infoLabel}>{item[0]}</Text>
            <Text style={styles.infoValue}>{item[1]}</Text>
          </View>
        ))}
      </View>
      <View style={styles.locationCard}>
        <Text style={styles.infoLabel}>Location</Text>
        <Text style={styles.infoValue}>{event.location}</Text>
      </View>
      <Pressable style={styles.button} onPress={() => navigation.navigate('EventReserve', {eventId: event.id})}>
        <Text style={styles.buttonText}>Reserve Seat</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: {color: theme.colors.blue, fontWeight: '600', fontSize: moderateScale(16)},
  image: {height: verticalScale(240), borderRadius: 26, overflow: 'hidden', marginTop: verticalScale(8)},
  imageStyle: {borderRadius: 26},
  tag: {margin: scale(12), alignSelf: 'flex-start', backgroundColor: 'rgba(63,152,255,0.82)', borderRadius: 999, paddingHorizontal: scale(12), paddingVertical: verticalScale(7)},
  tagText: {color: '#dff0ff', fontWeight: '700'},
  title: {color: '#fff', fontSize: moderateScale(30), fontWeight: '800', marginTop: verticalScale(18)},
  description: {color: '#9aa6b8', fontSize: moderateScale(16), lineHeight: moderateScale(26), marginTop: verticalScale(14)},
  infoGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: scale(10), marginTop: verticalScale(10)},
  infoCard: {width: '48.5%', backgroundColor: '#121b2b', borderRadius: 18, borderWidth: 1, borderColor: theme.colors.line, padding: scale(14)},
  infoLabel: {color: '#7d8aa2', fontSize: moderateScale(12)},
  infoValue: {color: '#fff', fontSize: moderateScale(17), fontWeight: '700', marginTop: verticalScale(8)},
  locationCard: {backgroundColor: '#121b2b', borderRadius: 18, borderWidth: 1, borderColor: theme.colors.line, padding: scale(14)},
  button: {marginTop: verticalScale(14), backgroundColor: theme.colors.blue, borderRadius: 18, alignItems: 'center', paddingVertical: verticalScale(17)},
  buttonText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(16)},
});
