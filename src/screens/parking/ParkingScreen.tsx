import React, {useMemo, useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {FadeInView} from '../../components/FadeInView';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';

const levels = [
  {level: 1, free: 18},
  {level: 2, free: 24},
  {level: 3, free: 10},
];

const spots = Array.from({length: 40}, (_, index) => {
  const number = index + 1;
  const vip = [3, 13, 25, 28].includes(number);
  const reserved = [20, 30, 34, 37].includes(number);
  const occupied = [7, 9, 12, 17, 22, 32, 35, 36].includes(number);
  return {
    label: number,
    state: vip ? 'vip' : reserved ? 'reserved' : occupied ? 'occupied' : 'free',
  };
});

export function ParkingScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {parkingReservations, deleteParking, updateParking} = useApp();
  const [selectedLevel, setSelectedLevel] = useState(2);
  const [selectedSpot, setSelectedSpot] = useState('B-14');

  const levelPrefix = useMemo(() => (selectedLevel === 1 ? 'A' : selectedLevel === 2 ? 'B' : 'C'), [selectedLevel]);

  return (
    <Screen>
      <FadeInView delay={80}>
        <Text style={styles.title}>Smart Parking</Text>
        <Text style={styles.subtitle}>Select your level and choose a space</Text>
      </FadeInView>
      <FadeInView delay={120}>
        <View style={styles.levelsRow}>
          {levels.map(item => (
            <Pressable
              key={item.level}
              onPress={() => setSelectedLevel(item.level)}
              style={[styles.levelCard, selectedLevel === item.level && styles.levelCardActive]}>
              <Text style={[styles.levelTitle, selectedLevel === item.level && styles.levelTitleActive]}>Level {item.level}</Text>
              <Text style={styles.levelFree}>{item.free} free</Text>
            </Pressable>
          ))}
        </View>
      </FadeInView>
      <FadeInView delay={160}>
        <View style={styles.legendRow}>
          {[
            ['Free', '#18c67f'],
            ['Occupied', '#ff4f5e'],
            ['Reserved', '#d8a826'],
            ['Vip', '#8a5eff'],
          ].map(item => (
            <View key={item[0]} style={styles.legendItem}>
              <View style={[styles.legendDot, {backgroundColor: item[1]}]} />
              <Text style={styles.legendText}>{item[0]}</Text>
            </View>
          ))}
        </View>
        <View style={styles.mapCard}>
          <Text style={styles.mapLabel}>LEVEL {selectedLevel} · TAP TO SELECT</Text>
          <View style={styles.spotGrid}>
            {spots.map((spot, index) => {
              const label = `${levelPrefix}-${String(index + 1).padStart(2, '0')}`;
              const isSelected = label === selectedSpot;
              return (
                <Pressable
                  key={label}
                  onPress={() => spot.state !== 'occupied' && setSelectedSpot(label)}
                  style={[
                    styles.spot,
                    spot.state === 'free' && styles.free,
                    spot.state === 'occupied' && styles.occupied,
                    spot.state === 'reserved' && styles.reserved,
                    spot.state === 'vip' && styles.vip,
                    isSelected && styles.selectedSpot,
                  ]}>
                  <Text style={styles.spotText}>{index + 1}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </FadeInView>
      <FadeInView delay={200}>
        <View style={styles.bottomLegend}>
          {[
            ['24 Free', '#18c67f'],
            ['8 Occupied', '#ff4f5e'],
            ['4 Reserved', '#d8a826'],
            ['4 VIP', '#8a5eff'],
          ].map(item => (
            <View key={item[0]} style={styles.summaryBox}>
              <View style={[styles.summaryDot, {backgroundColor: item[1]}]} />
              <Text style={styles.summaryText}>{item[0]}</Text>
            </View>
          ))}
        </View>
      </FadeInView>
      <Pressable style={styles.reserveButton} onPress={() => navigation.navigate('ParkingReserve', {spot: selectedSpot, level: selectedLevel})}>
        <Text style={styles.reserveButtonText}>Reserve Space {selectedSpot}</Text>
      </Pressable>
      <FadeInView delay={240}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Reservations</Text>
          <Pressable onPress={() => navigation.navigate('ParkingReserve', {spot: selectedSpot, level: selectedLevel})}>
            <Text style={styles.link}>See all</Text>
          </Pressable>
        </View>
        {parkingReservations.map(item => (
          <View key={item.id} style={styles.reservationCard}>
            <View style={styles.reservationTop}>
              <Text style={styles.resId}>{item.id}</Text>
              <View style={[
                styles.statusChip,
                item.status === 'Active' ? styles.activeStatus : item.status === 'Upcoming' ? styles.upcomingStatus : styles.completedStatus,
              ]}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.spaceTitle}>Space {item.spot}</Text>
            <Text style={styles.meta}>Level {item.level}</Text>
            <Text style={styles.meta}>{item.startDate} · {item.startTime} → {item.endDate} · {item.endTime}</Text>
            <View style={styles.cardActions}>
              <Pressable
                style={styles.actionButton}
                onPress={() => navigation.navigate('ParkingReserve', {spot: item.spot, level: item.level})}>
                <Text style={styles.actionText}>Edit</Text>
              </Pressable>
              <Pressable
                style={[styles.actionButton, item.status === 'Upcoming' ? styles.cancelButton : styles.extendButton]}
                onPress={() => {
                  if (item.status === 'Upcoming') {
                    deleteParking(item.id);
                    return;
                  }
                  updateParking(item.id, {endTime: '11:00 PM'});
                }}>
                <Text style={styles.actionText}>{item.status === 'Upcoming' ? 'Cancel' : 'Extend'}</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </FadeInView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {color: '#fff', fontSize: moderateScale(28), fontWeight: '800'},
  subtitle: {color: '#7f8c9d', marginTop: verticalScale(6)},
  levelsRow: {flexDirection: 'row', gap: scale(10)},
  levelCard: {flex: 1, backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 20, paddingVertical: verticalScale(18), alignItems: 'center'},
  levelCardActive: {backgroundColor: '#16355f', borderColor: '#3f98ff'},
  levelTitle: {color: '#dbe5f3', fontWeight: '800', fontSize: moderateScale(20)},
  levelTitleActive: {color: '#66b7ff'},
  levelFree: {color: '#18c67f', marginTop: verticalScale(6), fontWeight: '700'},
  legendRow: {flexDirection: 'row', flexWrap: 'wrap', gap: scale(12)},
  legendItem: {flexDirection: 'row', alignItems: 'center'},
  legendDot: {width: 10, height: 10, borderRadius: 999, marginRight: scale(6)},
  legendText: {color: '#8f9aae', fontSize: moderateScale(12)},
  mapCard: {backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 24, padding: scale(14)},
  mapLabel: {color: '#66758c', textAlign: 'center', marginBottom: verticalScale(12), fontSize: moderateScale(12), letterSpacing: 1.1},
  spotGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: scale(6)},
  spot: {width: '11.6%', height: verticalScale(34), borderRadius: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1},
  free: {backgroundColor: 'rgba(24,198,127,0.12)', borderColor: 'rgba(24,198,127,0.4)'},
  occupied: {backgroundColor: 'rgba(255,79,94,0.12)', borderColor: 'rgba(255,79,94,0.4)'},
  reserved: {backgroundColor: 'rgba(216,168,38,0.12)', borderColor: 'rgba(216,168,38,0.4)'},
  vip: {backgroundColor: 'rgba(138,94,255,0.14)', borderColor: 'rgba(138,94,255,0.44)'},
  selectedSpot: {backgroundColor: '#75b8ff', borderColor: '#75b8ff'},
  spotText: {color: '#dce6f4', fontSize: moderateScale(12), fontWeight: '700'},
  bottomLegend: {flexDirection: 'row', flexWrap: 'wrap', gap: scale(10)},
  summaryBox: {flex: 1, minWidth: '23%', backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 16, paddingVertical: verticalScale(14), alignItems: 'center'},
  summaryDot: {width: 12, height: 12, borderRadius: 999, marginBottom: verticalScale(8)},
  summaryText: {color: '#8f9aae', fontSize: moderateScale(12)},
  reserveButton: {backgroundColor: theme.colors.blue, borderRadius: 18, alignItems: 'center', paddingVertical: verticalScale(17)},
  reserveButtonText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(16)},
  sectionHeader: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  sectionTitle: {color: '#fff', fontSize: moderateScale(20), fontWeight: '800'},
  link: {color: theme.colors.blue, fontWeight: '700'},
  reservationCard: {backgroundColor: '#121b2b', borderRadius: 20, borderWidth: 1, borderColor: theme.colors.line, padding: scale(14), marginTop: verticalScale(10)},
  reservationTop: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  resId: {color: '#6f798c', fontSize: moderateScale(11)},
  statusChip: {paddingHorizontal: scale(10), paddingVertical: verticalScale(6), borderRadius: 999},
  activeStatus: {backgroundColor: 'rgba(24,198,127,0.18)'},
  upcomingStatus: {backgroundColor: 'rgba(63,152,255,0.18)'},
  completedStatus: {backgroundColor: 'rgba(255,255,255,0.08)'},
  statusText: {color: '#dfe8f5', fontWeight: '700', fontSize: moderateScale(11)},
  spaceTitle: {color: '#fff', fontSize: moderateScale(24), fontWeight: '800', marginTop: verticalScale(10)},
  meta: {color: '#8391a7', marginTop: verticalScale(6)},
  cardActions: {flexDirection: 'row', gap: scale(10), marginTop: verticalScale(14)},
  actionButton: {flex: 1, borderWidth: 1, borderColor: theme.colors.line, borderRadius: 14, alignItems: 'center', paddingVertical: verticalScale(12)},
  extendButton: {backgroundColor: '#17355d'},
  cancelButton: {backgroundColor: 'rgba(109,39,53,0.35)'},
  actionText: {color: '#e1e8f6', fontWeight: '700'},
});
