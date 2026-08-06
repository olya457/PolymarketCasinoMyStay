import React from 'react';
import {ImageBackground, Pressable, StyleSheet, Text, View} from 'react-native';
import {Screen} from '../../components/Screen';
import {FadeInView} from '../../components/FadeInView';
import {assets} from '../../data/assets';
import {useApp} from '../../contexts/AppContext';
import {theme} from '../../theme/theme';
import {isSmallScreen, moderateScale, scale, verticalScale} from '../../utils/layout';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';

export function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {roomNumber, catalogs} = useApp();
  const featuredEvent = catalogs.events[4];
  const featuredDish = catalogs.dishes[1];

  const quickLinks = [
    {title: 'Concierge', icon: '🔔', action: () => navigation.navigate('NewRequest', {})},
    {title: 'Room Service', icon: '🍽️', action: () => navigation.navigate('Tabs', {screen: 'Dining'})},
    {title: 'Events', icon: '🎭', action: () => navigation.navigate('Tabs', {screen: 'Events'})},
    {title: 'Parking', icon: '🚗', action: () => navigation.navigate('Tabs', {screen: 'Parking'})},
    {title: 'Spa & Pool', icon: '🧖', action: () => navigation.navigate('BlogDetails', {postId: catalogs.blogPosts[2].id})},
    {title: 'Blog', icon: '📰', action: () => navigation.navigate('BlogDetails', {postId: catalogs.blogPosts[1].id})},
  ];

  return (
    <Screen>
      <FadeInView delay={60}>
        <ImageBackground source={assets.homeHero} style={styles.hero} imageStyle={styles.heroImage}>
          <View style={styles.heroTop}>
            <Text style={styles.weather}>89°F</Text>
            <Text style={styles.weatherCity}>Las Vegas</Text>
          </View>
          <Text style={styles.welcome}>Welcome to,</Text>
          <Text style={styles.hotel}>Polymarket Casino Hotel</Text>
          <View style={styles.badgesRow}>
            <View style={styles.badge}><Text style={styles.badgeText}>Room {roomNumber} · Grand Suite</Text></View>
            <View style={[styles.badge, styles.badgeGold]}><Text style={styles.badgeText}>Platinum Member</Text></View>
          </View>
        </ImageBackground>
      </FadeInView>
      <FadeInView delay={120} style={styles.statsRow}>
        {[
          ['⭐', '4.97', 'Guest Rating'],
          ['🎭', '5', 'Events Today'],
          ['☀️', '23°C', 'Outdoor Temp'],
          ['🛎️', '24/7', 'Concierge'],
        ].map(item => (
          <View key={item[1]} style={styles.statCard}>
            <Text style={styles.statEmoji}>{item[0]}</Text>
            <Text style={styles.statValue}>{item[1]}</Text>
            <Text style={styles.statLabel}>{item[2]}</Text>
          </View>
        ))}
      </FadeInView>
      <FadeInView delay={180}>
        <Text style={styles.sectionTitleCompact}>Quick Access</Text>
        <View style={styles.grid}>
          {quickLinks.map(link => (
            <Pressable key={link.title} style={styles.quickCard} onPress={link.action}>
              <View style={styles.quickIcon}><Text style={styles.quickEmoji}>{link.icon}</Text></View>
              <Text style={styles.quickText}>{link.title}</Text>
            </Pressable>
          ))}
        </View>
      </FadeInView>
      <FadeInView delay={220}>
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitleCompact}>Announcements</Text>
          <Pressable onPress={() => navigation.navigate('EventDetails', {eventId: catalogs.events[0].id})}>
            <Text style={styles.link}>See all</Text>
          </Pressable>
        </View>
        {[
          ['🎵', 'Live Jazz Tonight', 'Blue Velvet Lounge · 9 PM - Midnight', '#7f59ff'],
          ['✨', 'VIP Upgrade Available', 'Presidential Suite now open for your stay', '#d8a826'],
          ['🥂', 'Complimentary Welcome', 'Champagne service in lobby until 11 PM', '#3f98ff'],
        ].map(item => (
          <View key={item[1]} style={[styles.announcement, {borderColor: item[3]}]}>
            <Text style={styles.announcementIcon}>{item[0]}</Text>
            <View style={styles.announcementText}>
              <Text style={styles.announcementTitle}>{item[1]}</Text>
              <Text style={styles.announcementSubtitle}>{item[2]}</Text>
            </View>
          </View>
        ))}
      </FadeInView>
      <FadeInView delay={260}>
        <Text style={styles.sectionTitleCompact}>Tonight's Feature</Text>
        <ImageBackground source={featuredEvent.image} style={styles.featureCard} imageStyle={styles.featureImage}>
          <View style={styles.featureTag}><Text style={styles.featureTagText}>TONIGHT · 8 PM</Text></View>
          <View style={styles.featureRight}><Text style={styles.featureSeats}>12 seats left</Text></View>
          <View style={styles.featureBottom}>
            <Text style={styles.featureTitle}>{featuredEvent.title}</Text>
            <Text style={styles.featureMeta}>{featuredEvent.location} · Open Bar</Text>
            <Pressable style={styles.reserveButton} onPress={() => navigation.navigate('EventDetails', {eventId: featuredEvent.id})}>
              <Text style={styles.reserveButtonText}>Reserve Seat</Text>
            </Pressable>
          </View>
        </ImageBackground>
      </FadeInView>
      <FadeInView delay={300}>
        <Text style={styles.sectionTitleCompact}>Chef's Recommendation</Text>
        <Pressable style={styles.dishCard} onPress={() => navigation.navigate('DiningDetails', {dishId: featuredDish.id})}>
          <ImageBackground source={featuredDish.image} style={styles.dishThumb} imageStyle={styles.dishThumbImage} />
          <View style={styles.dishInfo}>
            <Text style={styles.smallCaps}>CHEF'S PICK TONIGHT</Text>
            <Text style={styles.dishTitle}>{featuredDish.title}</Text>
            <Text style={styles.dishDesc}>Pan-seared with truffle jus and seasonal vegetables.</Text>
            <Text style={styles.dishPrice}>${featuredDish.price}</Text>
          </View>
          <View style={styles.orderNow}><Text style={styles.orderNowText}>Order Now</Text></View>
        </Pressable>
      </FadeInView>
      <FadeInView delay={340}>
        <View style={styles.parkingMini}>
          <Text style={styles.quickEmoji}>🚗</Text>
          <View style={{flex: 1}}>
            <Text style={styles.announcementTitle}>Smart Parking</Text>
            <Text style={styles.announcementSubtitle}>47 spaces available on Level 2</Text>
          </View>
          <Text style={styles.parkingFill}>39% full</Text>
        </View>
      </FadeInView>
      <FadeInView delay={380}>
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitleCompact}>Hotel Highlights</Text>
          <Pressable onPress={() => navigation.navigate('BlogDetails', {postId: catalogs.blogPosts[4].id})}>
            <Text style={styles.link}>View all</Text>
          </Pressable>
        </View>
        <View style={styles.highlightRow}>
          {[
            [assets.highlightPool, 'Infinity Pool', 'Open 7 AM - 11 PM'],
            [assets.highlightCasino, 'Grand Casino', 'Open 24 hours'],
            [assets.highlightSpa, 'Luxury Spa', 'Book now'],
          ].map(item => (
            <ImageBackground key={item[1] as string} source={item[0]} style={styles.highlightCard} imageStyle={styles.highlightImage}>
              <View style={styles.highlightOverlay}>
                <Text style={styles.highlightTitle}>{item[1]}</Text>
                <Text style={styles.highlightMeta}>{item[2]}</Text>
              </View>
            </ImageBackground>
          ))}
        </View>
      </FadeInView>
      <FadeInView delay={420}>
        <Text style={styles.sectionTitleCompact}>Recent Activity</Text>
        <View style={styles.listCard}>
          {[
            ['🛎️', 'Towel request delivered', '12 min ago', 'Completed'],
            ['🍽️', 'Wagyu Tenderloin ordered', '1 hr ago', 'Delivered'],
            ['🎭', 'Rooftop Party reserved', '3 hrs ago', 'Confirmed'],
          ].map(item => (
            <View key={item[1]} style={styles.activityRow}>
              <Text style={styles.activityEmoji}>{item[0]}</Text>
              <View style={{flex: 1}}>
                <Text style={styles.activityTitle}>{item[1]}</Text>
                <Text style={styles.activityMeta}>{item[2]}</Text>
              </View>
              <Text style={styles.activityStatus}>{item[3]}</Text>
            </View>
          ))}
        </View>
      </FadeInView>
      <FadeInView delay={460}>
        <View style={styles.offer}>
          <Text style={styles.offerCaps}>EXCLUSIVE OFFER</Text>
          <Text style={styles.offerTitle}>VIP Experience Package</Text>
          <Text style={styles.offerText}>
            Private butler · Helicopter tour · Chef's table dinner · Spa day included
          </Text>
          <Pressable style={styles.offerButton} onPress={() => navigation.navigate('EventDetails', {eventId: featuredEvent.id})}>
            <Text style={styles.offerButtonText}>Discover More</Text>
          </Pressable>
        </View>
      </FadeInView>
      <FadeInView delay={500}>
        <Text style={styles.sectionTitleCompact}>Hotel Tips</Text>
        {[
          'Use the digital key to access your suite and all hotel facilities.',
          'The Executive Lounge on floor 32 offers panoramic city views.',
          'Request turn-down service before 9 PM for evening preparation.',
        ].map((tip, idx) => (
          <View key={tip} style={styles.tipCard}>
            <View style={styles.tipIndex}><Text style={styles.tipIndexText}>{idx + 1}</Text></View>
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </FadeInView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: verticalScale(isSmallScreen ? 168 : 184),
    borderRadius: 24,
    overflow: 'hidden',
    padding: scale(16),
    justifyContent: 'flex-end',
  },
  heroImage: {borderRadius: 24},
  heroTop: {
    position: 'absolute',
    top: verticalScale(16),
    right: scale(16),
    backgroundColor: 'rgba(11,18,28,0.72)',
    borderRadius: 16,
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
  },
  weather: {color: '#fff', fontWeight: '800', fontSize: moderateScale(isSmallScreen ? 19 : 22)},
  weatherCity: {color: '#b2bccb', fontSize: moderateScale(11)},
  welcome: {color: '#eef2f8', fontSize: moderateScale(isSmallScreen ? 16 : 18)},
  hotel: {color: '#fff', fontSize: moderateScale(isSmallScreen ? 24 : 28), fontWeight: '800', maxWidth: '84%'},
  badgesRow: {marginTop: verticalScale(10), flexDirection: 'row', flexWrap: 'wrap', gap: scale(8)},
  badge: {backgroundColor: 'rgba(35,86,164,0.78)', paddingHorizontal: scale(12), paddingVertical: verticalScale(7), borderRadius: 999},
  badgeGold: {backgroundColor: 'rgba(128,97,19,0.9)'},
  badgeText: {color: '#edf3ff', fontSize: moderateScale(11), fontWeight: '700'},
  statsRow: {flexDirection: 'row', gap: scale(8)},
  statCard: {flex: 1, backgroundColor: '#121b2b', borderRadius: 18, paddingVertical: verticalScale(isSmallScreen ? 11 : 14), alignItems: 'center', borderWidth: 1, borderColor: theme.colors.line},
  statEmoji: {fontSize: moderateScale(16)},
  statValue: {color: '#fff', fontSize: moderateScale(isSmallScreen ? 18 : 20), fontWeight: '800', marginTop: verticalScale(6)},
  statLabel: {color: '#96a3b8', fontSize: moderateScale(11), marginTop: verticalScale(2)},
  sectionTitle: {color: '#fff', fontSize: moderateScale(28), fontWeight: '800'},
  sectionTitleCompact: {color: '#fff', fontSize: moderateScale(isSmallScreen ? 18 : 20), fontWeight: '800'},
  sectionRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  link: {color: theme.colors.blue, fontWeight: '700'},
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: verticalScale(10),
  },
  quickCard: {
    width: '31.5%',
    minHeight: verticalScale(isSmallScreen ? 98 : 108),
    backgroundColor: '#121b2b',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.line,
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickIcon: {width: 40, height: 40, borderRadius: 12, backgroundColor: '#14304f', alignItems: 'center', justifyContent: 'center'},
  quickEmoji: {fontSize: moderateScale(18)},
  quickText: {color: '#edf1f8', fontSize: moderateScale(isSmallScreen ? 12 : 13), fontWeight: '600', marginTop: verticalScale(10), textAlign: 'center'},
  announcement: {flexDirection: 'row', alignItems: 'center', backgroundColor: '#121b2b', borderWidth: 1, borderRadius: 18, padding: scale(14), marginTop: verticalScale(8)},
  announcementIcon: {fontSize: moderateScale(20), marginRight: scale(12)},
  announcementText: {flex: 1},
  announcementTitle: {color: '#fff', fontSize: moderateScale(15), fontWeight: '700'},
  announcementSubtitle: {color: '#8f9aae', fontSize: moderateScale(12), marginTop: verticalScale(4)},
  featureCard: {height: verticalScale(180), borderRadius: 24, overflow: 'hidden', padding: scale(14), justifyContent: 'space-between'},
  featureImage: {borderRadius: 24},
  featureTag: {alignSelf: 'flex-start', backgroundColor: 'rgba(216,168,38,0.92)', borderRadius: 999, paddingHorizontal: scale(12), paddingVertical: verticalScale(7)},
  featureTagText: {color: '#2b2104', fontWeight: '800', fontSize: moderateScale(11)},
  featureRight: {position: 'absolute', top: verticalScale(14), right: scale(14), backgroundColor: 'rgba(134,32,53,0.82)', borderRadius: 999, paddingHorizontal: scale(10), paddingVertical: verticalScale(6)},
  featureSeats: {color: '#ffe0e6', fontSize: moderateScale(10), fontWeight: '700'},
  featureBottom: {},
  featureTitle: {color: '#fff', fontSize: moderateScale(26), fontWeight: '800'},
  featureMeta: {color: '#d7deea', fontSize: moderateScale(13), marginTop: verticalScale(4)},
  reserveButton: {marginTop: verticalScale(12), alignSelf: 'flex-start', backgroundColor: theme.colors.blue, borderRadius: 999, paddingHorizontal: scale(16), paddingVertical: verticalScale(10)},
  reserveButtonText: {color: '#fff', fontWeight: '800'},
  dishCard: {flexDirection: 'row', alignItems: 'center', backgroundColor: '#121b2b', borderRadius: 22, padding: scale(12), borderWidth: 1, borderColor: theme.colors.line},
  dishThumb: {width: scale(96), height: scale(96), borderRadius: 16, overflow: 'hidden'},
  dishThumbImage: {borderRadius: 16},
  dishInfo: {flex: 1, marginLeft: scale(12)},
  smallCaps: {color: '#8092af', fontSize: moderateScale(10), letterSpacing: 1.1},
  dishTitle: {color: '#fff', fontSize: moderateScale(20), fontWeight: '700', marginTop: verticalScale(4)},
  dishDesc: {color: '#97a2b5', fontSize: moderateScale(12), lineHeight: moderateScale(18), marginTop: verticalScale(4)},
  dishPrice: {color: theme.colors.blue, fontSize: moderateScale(24), fontWeight: '800', marginTop: verticalScale(8)},
  orderNow: {backgroundColor: theme.colors.blue, borderRadius: 14, paddingHorizontal: scale(14), paddingVertical: verticalScale(10)},
  orderNowText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(12)},
  parkingMini: {flexDirection: 'row', alignItems: 'center', backgroundColor: '#121b2b', borderRadius: 18, padding: scale(14), borderWidth: 1, borderColor: theme.colors.line},
  parkingFill: {color: '#78baf7', fontWeight: '700', fontSize: moderateScale(12)},
  highlightRow: {flexDirection: 'row', gap: scale(10)},
  highlightCard: {flex: 1, height: verticalScale(108), borderRadius: 18, overflow: 'hidden', justifyContent: 'flex-end'},
  highlightImage: {borderRadius: 18},
  highlightOverlay: {padding: scale(12), backgroundColor: 'rgba(3,8,18,0.28)'},
  highlightTitle: {color: '#fff', fontSize: moderateScale(15), fontWeight: '700'},
  highlightMeta: {color: '#bac4d3', fontSize: moderateScale(11), marginTop: verticalScale(3)},
  listCard: {backgroundColor: '#121b2b', borderRadius: 20, borderWidth: 1, borderColor: theme.colors.line},
  activityRow: {flexDirection: 'row', alignItems: 'center', padding: scale(14), borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)'},
  activityEmoji: {fontSize: moderateScale(18), marginRight: scale(10)},
  activityTitle: {color: '#fff', fontWeight: '600'},
  activityMeta: {color: '#8f9aae', fontSize: moderateScale(11), marginTop: verticalScale(4)},
  activityStatus: {color: '#1ac77c', fontWeight: '700', fontSize: moderateScale(12)},
  offer: {backgroundColor: '#2957b8', borderRadius: 26, padding: scale(20)},
  offerCaps: {color: '#d8bd70', fontSize: moderateScale(11), letterSpacing: 1.8},
  offerTitle: {color: '#fff', fontSize: moderateScale(30), fontWeight: '800', marginTop: verticalScale(8)},
  offerText: {color: '#d8e4ff', fontSize: moderateScale(14), lineHeight: moderateScale(21), marginTop: verticalScale(8)},
  offerButton: {marginTop: verticalScale(18), backgroundColor: theme.colors.gold, alignSelf: 'flex-start', paddingHorizontal: scale(18), paddingVertical: verticalScale(12), borderRadius: 999},
  offerButtonText: {color: '#2c2204', fontWeight: '800'},
  tipCard: {backgroundColor: '#121b2b', borderRadius: 18, padding: scale(14), borderWidth: 1, borderColor: theme.colors.line, flexDirection: 'row', alignItems: 'center', marginTop: verticalScale(8)},
  tipIndex: {width: 24, height: 24, borderRadius: 999, backgroundColor: '#14355f', alignItems: 'center', justifyContent: 'center', marginRight: scale(12)},
  tipIndexText: {color: '#7ec1ff', fontWeight: '800', fontSize: moderateScale(11)},
  tipText: {color: '#aeb7c7', flex: 1, lineHeight: moderateScale(20)},
});
