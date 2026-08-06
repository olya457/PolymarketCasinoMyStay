import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {FadeInView} from '../../components/FadeInView';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';

export function RequestsScreen() {
  const {catalogs, requests} = useApp();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Screen>
      <FadeInView delay={80}>
        <Text style={styles.title}>Guest Requests</Text>
        <Text style={styles.subtitle}>Personalized hotel services at your fingertips</Text>
      </FadeInView>
      <FadeInView delay={120}>
        <View style={styles.banner}>
          <View>
            <Text style={styles.bannerTitle}>How can we assist you?</Text>
            <Text style={styles.bannerText}>Select a service category below</Text>
          </View>
          <Text style={styles.bannerEmoji}>🛎️</Text>
        </View>
      </FadeInView>
      <FadeInView delay={160}>
        <Text style={styles.sectionTitle}>Service Categories</Text>
        <View style={styles.grid}>
          {catalogs.requestCategories.map(category => (
            <Pressable
              key={category.id}
              style={styles.categoryCard}
              onPress={() => navigation.navigate('NewRequest', {preselectedCategoryId: category.id})}>
              <View style={[styles.categoryIcon, {backgroundColor: `${category.color}22`}]}>
                <Text style={styles.categoryEmoji}>{category.emoji}</Text>
              </View>
              <Text style={styles.categoryTitle}>{category.title}</Text>
              <Text style={styles.categorySubtitle}>{category.subtitle}</Text>
            </Pressable>
          ))}
        </View>
      </FadeInView>
      <FadeInView delay={200}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Requests</Text>
          <Text style={styles.filter}>Filter</Text>
        </View>
        {requests.map(item => (
          <View key={item.id} style={styles.requestCard}>
            <View style={styles.requestTop}>
              <Text style={styles.requestId}>{item.id}</Text>
              <View
                style={[
                  styles.statusChip,
                  item.status === 'Completed'
                    ? styles.completed
                    : item.status === 'Assigned'
                    ? styles.assigned
                    : styles.accepted,
                ]}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.requestTitle}>{item.categoryTitle}</Text>
            <Text style={styles.requestDesc}>{item.description}</Text>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  {width: item.status === 'Completed' ? '100%' : item.status === 'Assigned' ? '82%' : '56%'},
                ]}
              />
            </View>
            <Text style={styles.requestMeta}>{item.createdAt} · Room {item.roomNumber}</Text>
          </View>
        ))}
      </FadeInView>
      <Pressable style={styles.fab} onPress={() => navigation.navigate('NewRequest', {})}>
        <Text style={styles.fabText}>+ New Request</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {color: '#fff', fontSize: moderateScale(28), fontWeight: '800'},
  subtitle: {color: '#7f8c9d', marginTop: verticalScale(6), fontSize: moderateScale(14)},
  banner: {backgroundColor: '#224ea7', borderRadius: 24, padding: scale(18), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  bannerTitle: {color: '#fff', fontSize: moderateScale(24), fontWeight: '800', maxWidth: '70%'},
  bannerText: {color: '#d7e6ff', marginTop: verticalScale(6)},
  bannerEmoji: {fontSize: moderateScale(30)},
  sectionTitle: {color: '#fff', fontSize: moderateScale(20), fontWeight: '800'},
  grid: {flexDirection: 'row', flexWrap: 'wrap', gap: scale(10)},
  categoryCard: {width: '48.5%', backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 20, padding: scale(14), minHeight: verticalScale(126)},
  categoryIcon: {width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center'},
  categoryEmoji: {fontSize: moderateScale(18)},
  categoryTitle: {color: '#fff', fontSize: moderateScale(15), fontWeight: '700', marginTop: verticalScale(12)},
  categorySubtitle: {color: '#7f8c9d', fontSize: moderateScale(12), lineHeight: moderateScale(18), marginTop: verticalScale(6)},
  sectionHeader: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  filter: {color: theme.colors.blue, fontWeight: '700'},
  requestCard: {backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 20, padding: scale(14), marginTop: verticalScale(10)},
  requestTop: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  requestId: {color: '#72829b', fontSize: moderateScale(11)},
  statusChip: {paddingHorizontal: scale(10), paddingVertical: verticalScale(6), borderRadius: 999},
  completed: {backgroundColor: 'rgba(24,198,127,0.18)'},
  assigned: {backgroundColor: 'rgba(63,152,255,0.18)'},
  accepted: {backgroundColor: 'rgba(216,168,38,0.18)'},
  statusText: {color: '#dce8fc', fontSize: moderateScale(11), fontWeight: '700'},
  requestTitle: {color: '#fff', fontSize: moderateScale(20), fontWeight: '700', marginTop: verticalScale(10)},
  requestDesc: {color: '#9ba7bb', fontSize: moderateScale(13), lineHeight: moderateScale(19), marginTop: verticalScale(6)},
  progressTrack: {height: 6, borderRadius: 999, overflow: 'hidden', backgroundColor: '#23324b', marginTop: verticalScale(14)},
  progressFill: {height: '100%', backgroundColor: '#18c67f'},
  requestMeta: {color: '#7f8c9d', fontSize: moderateScale(12), marginTop: verticalScale(10)},
  fab: {backgroundColor: theme.colors.blue, borderRadius: 999, alignItems: 'center', justifyContent: 'center', paddingVertical: verticalScale(16), marginTop: verticalScale(4)},
  fabText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(16)},
});
