import React, {useMemo, useState} from 'react';
import {ImageBackground, Pressable, StyleSheet, Text, View} from 'react-native';
import {Screen} from '../../components/Screen';
import {FadeInView} from '../../components/FadeInView';
import {useApp} from '../../contexts/AppContext';
import {moderateScale, scale, verticalScale} from '../../utils/layout';
import {theme} from '../../theme/theme';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';

export function EventsScreen() {
  const {catalogs} = useApp();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Tonight', 'This Week', 'Dining', 'Entertainment'];

  const filteredEvents = useMemo(() => {
    const today = new Date('2026-08-13');
    const weekAhead = new Date('2026-08-20');

    return catalogs.events.filter(item => {
      if (activeFilter === 'All') {
        return true;
      }

      if (activeFilter === 'Tonight') {
        return item.dateLabel === 'Tonight';
      }

      if (activeFilter === 'This Week') {
        const eventDate = new Date(item.dateISO);
        return eventDate >= today && eventDate <= weekAhead;
      }

      if (activeFilter === 'Dining') {
        return item.tag === 'Dining' || item.tag === 'Tasting';
      }

      if (activeFilter === 'Entertainment') {
        return ['Music', 'Entertainment', 'Featured', 'Celebration'].includes(
          item.tag,
        );
      }

      return true;
    });
  }, [activeFilter, catalogs.events]);

  const featured = filteredEvents[0] || catalogs.events[4];

  return (
    <Screen>
      <FadeInView delay={80}>
        <Text style={styles.title}>Events & Entertainment</Text>
        <Text style={styles.subtitle}>Curated experiences crafted for you</Text>
      </FadeInView>
      <FadeInView delay={120}>
        <ImageBackground source={featured.image} style={styles.featured} imageStyle={styles.featuredImage}>
          <View style={styles.featurePill}><Text style={styles.featurePillText}>FEATURED TONIGHT</Text></View>
          <View style={styles.featureBottom}>
            <Text style={styles.featureTitle}>{featured.title}</Text>
            <Text style={styles.featureMeta}>{featured.time} · {featured.location}</Text>
            <Text style={styles.seats}>{featured.seatsLeft} seats left</Text>
          </View>
        </ImageBackground>
      </FadeInView>
      <FadeInView delay={160}>
        <View style={styles.filters}>
          {filters.map(item => (
            <Pressable
              key={item}
              style={[
                styles.filterChip,
                activeFilter === item && styles.filterActive,
              ]}
              onPress={() => setActiveFilter(item)}>
              <Text
                style={[
                  styles.filterText,
                  activeFilter === item && styles.filterTextActive,
                ]}>
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
      </FadeInView>
      <FadeInView delay={200}>
        {filteredEvents.map(item => (
          <Pressable key={item.id} style={styles.card} onPress={() => navigation.navigate('EventDetails', {eventId: item.id})}>
            <ImageBackground source={item.image} style={styles.cardImage} imageStyle={styles.cardImageStyle}>
              <View style={styles.cardTag}><Text style={styles.cardTagText}>{item.tag}</Text></View>
              <View style={styles.cardSeats}><Text style={styles.cardSeatsText}>{item.seatsLeft} left</Text></View>
            </ImageBackground>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDesc}>{item.description}</Text>
              <Text style={styles.cardMeta}>{item.dateLabel} · {item.time} · {item.duration}</Text>
              <Text style={styles.cardMeta}>{item.location}</Text>
              <Pressable style={styles.reserveButton} onPress={() => navigation.navigate('EventDetails', {eventId: item.id})}>
                <Text style={styles.reserveButtonText}>Reserve</Text>
              </Pressable>
            </View>
          </Pressable>
        ))}
      </FadeInView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {color: '#fff', fontSize: moderateScale(28), fontWeight: '800'},
  subtitle: {color: '#7f8c9d', marginTop: verticalScale(6)},
  featured: {height: verticalScale(170), borderRadius: 24, overflow: 'hidden', padding: scale(14), justifyContent: 'space-between'},
  featuredImage: {borderRadius: 24},
  featurePill: {alignSelf: 'flex-start', backgroundColor: '#d8a826', borderRadius: 999, paddingHorizontal: scale(12), paddingVertical: verticalScale(8)},
  featurePillText: {color: '#322605', fontSize: moderateScale(11), fontWeight: '800'},
  featureBottom: {},
  featureTitle: {color: '#fff', fontSize: moderateScale(26), fontWeight: '800'},
  featureMeta: {color: '#d1d9e6', marginTop: verticalScale(4)},
  seats: {color: '#ffcfda', marginTop: verticalScale(4), fontWeight: '700'},
  filters: {flexDirection: 'row', flexWrap: 'wrap', gap: scale(8)},
  filterChip: {backgroundColor: '#121b2b', borderRadius: 999, paddingHorizontal: scale(14), paddingVertical: verticalScale(10), borderWidth: 1, borderColor: theme.colors.line},
  filterActive: {backgroundColor: theme.colors.blue},
  filterText: {color: '#b6c2d3', fontWeight: '600'},
  filterTextActive: {color: '#fff'},
  card: {backgroundColor: '#121b2b', borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.line, marginTop: verticalScale(10)},
  cardImage: {height: verticalScale(170), padding: scale(12), justifyContent: 'space-between'},
  cardImageStyle: {borderTopLeftRadius: 24, borderTopRightRadius: 24},
  cardTag: {alignSelf: 'flex-start', backgroundColor: 'rgba(63,152,255,0.92)', borderRadius: 999, paddingHorizontal: scale(12), paddingVertical: verticalScale(7)},
  cardTagText: {color: '#dff0ff', fontSize: moderateScale(11), fontWeight: '700'},
  cardSeats: {alignSelf: 'flex-end', backgroundColor: 'rgba(173,54,74,0.9)', borderRadius: 999, paddingHorizontal: scale(10), paddingVertical: verticalScale(6)},
  cardSeatsText: {color: '#ffe4ea', fontSize: moderateScale(10), fontWeight: '700'},
  cardBody: {padding: scale(14)},
  cardTitle: {color: '#fff', fontSize: moderateScale(24), fontWeight: '800'},
  cardDesc: {color: '#96a3b8', fontSize: moderateScale(13), lineHeight: moderateScale(20), marginTop: verticalScale(10)},
  cardMeta: {color: '#77839a', fontSize: moderateScale(12), marginTop: verticalScale(8)},
  reserveButton: {alignSelf: 'flex-end', marginTop: verticalScale(14), backgroundColor: theme.colors.blue, borderRadius: 14, paddingHorizontal: scale(16), paddingVertical: verticalScale(10)},
  reserveButtonText: {color: '#fff', fontWeight: '800'},
});
