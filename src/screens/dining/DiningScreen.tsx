import React, {useMemo, useState} from 'react';
import {ImageBackground, Pressable, StyleSheet, Text, View} from 'react-native';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {FadeInView} from '../../components/FadeInView';
import {isSmallScreen, moderateScale, scale, verticalScale} from '../../utils/layout';
import {theme} from '../../theme/theme';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

export function DiningScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {catalogs, addToCart, cart} = useApp();
  const [activeCategory, setActiveCategory] = useState("Chef's Selection");
  const insets = useSafeAreaInsets();

  const menu = useMemo(
    () => catalogs.dishes.filter(item => item.category === activeCategory),
    [catalogs.dishes, activeCategory],
  );
  const getQuantity = (dishId: string) =>
    cart.find(item => item.dishId === dishId)?.quantity || 0;
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const dish = catalogs.dishes.find(entry => entry.id === item.dishId);
    return sum + (dish?.price || 0) * item.quantity;
  }, 0);

  return (
    <Screen contentStyle={cart.length ? {paddingBottom: insets.bottom + verticalScale(176)} : undefined}>
      <FadeInView delay={80}>
        <Text style={styles.title}>Room Service</Text>
        <Text style={styles.subtitle}>Chef-crafted, delivered to your suite</Text>
      </FadeInView>
      <FadeInView delay={120}>
        <ImageBackground source={catalogs.dishes[1].image} style={styles.hero} imageStyle={styles.heroImage}>
          <Text style={styles.heroTitle}>Gourmet dining wherever you are</Text>
          <Text style={styles.heroSubtitle}>Order by midnight · Delivery in 35-45 min</Text>
        </ImageBackground>
      </FadeInView>
      <FadeInView delay={160}>
        <View style={styles.categories}>
          {["Chef's Selection", 'Gourmet Classics', 'Sweet Indulgence'].map(item => (
            <Pressable
              key={item}
              onPress={() => setActiveCategory(item)}
              style={[styles.categoryChip, activeCategory === item && styles.activeChip]}>
              <Text style={[styles.categoryText, activeCategory === item && styles.activeChipText]}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </FadeInView>
      <FadeInView delay={200}>
        {menu.map(item => (
          <View key={item.id} style={styles.dishCard}>
            <Pressable
              style={styles.dishPressable}
              onPress={() => navigation.navigate('DiningDetails', {dishId: item.id})}>
              <ImageBackground source={item.image} style={styles.thumb} imageStyle={styles.thumbImage} />
              <View style={styles.dishInfo}>
                <View style={styles.titleRow}>
                  <Text style={styles.dishTitle}>{item.title}</Text>
                  {item.category === "Chef's Selection" ? <View style={styles.popular}><Text style={styles.popularText}>Popular</Text></View> : null}
                </View>
                <Text style={styles.rating}>★★★★★ 4.9</Text>
                <Text style={styles.dishDesc}>{item.description}</Text>
                <Text style={styles.meta}>{item.prep} · 620 kcal</Text>
                <Text style={styles.price}>${item.price}</Text>
              </View>
            </Pressable>
            <Pressable
              style={[
                styles.addButton,
                getQuantity(item.id) > 0 && styles.addButtonActive,
              ]}
              onPress={() => addToCart(item.id)}
              hitSlop={12}>
              <Text
                style={[
                  styles.addButtonText,
                  getQuantity(item.id) > 0 && styles.addButtonTextActive,
                ]}>
                {getQuantity(item.id) > 0 ? getQuantity(item.id) : '+'}
              </Text>
            </Pressable>
          </View>
        ))}
      </FadeInView>
      {cart.length ? (
        <Pressable
          style={[styles.cartBar, {bottom: insets.bottom + verticalScale(92)}]}
          onPress={() => navigation.navigate('Order')}>
          <View style={styles.cartCountWrap}>
            <Text style={styles.cartCount}>{cartCount}</Text>
          </View>
          <View style={styles.cartTextWrap}>
            <Text style={styles.cartTitle}>View Your Order</Text>
            <Text style={styles.cartMeta}>{cartCount} item{cartCount > 1 ? 's' : ''} selected</Text>
          </View>
          <Text style={styles.cartPrice}>${cartSubtotal.toFixed(2)}</Text>
        </Pressable>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {color: '#fff', fontSize: moderateScale(28), fontWeight: '800'},
  subtitle: {color: '#7f8c9d', marginTop: verticalScale(6)},
  hero: {height: verticalScale(140), borderRadius: 24, overflow: 'hidden', justifyContent: 'flex-end', padding: scale(16)},
  heroImage: {borderRadius: 24},
  heroTitle: {color: '#fff', fontSize: moderateScale(26), fontWeight: '800', maxWidth: '70%'},
  heroSubtitle: {color: '#dce6f4', marginTop: verticalScale(6)},
  categories: {flexDirection: 'row', gap: scale(8)},
  categoryChip: {backgroundColor: '#121b2b', paddingHorizontal: scale(14), paddingVertical: verticalScale(10), borderRadius: 999, borderWidth: 1, borderColor: theme.colors.line},
  activeChip: {backgroundColor: theme.colors.blue},
  categoryText: {color: '#b6c2d3', fontWeight: '700', fontSize: moderateScale(12)},
  activeChipText: {color: '#fff'},
  dishCard: {flexDirection: 'row', alignItems: 'center', backgroundColor: '#121b2b', borderRadius: 20, borderWidth: 1, borderColor: theme.colors.line, padding: scale(10), marginTop: verticalScale(10)},
  dishPressable: {flex: 1, flexDirection: 'row', alignItems: 'center'},
  thumb: {width: scale(92), height: scale(92), borderRadius: 14, overflow: 'hidden'},
  thumbImage: {borderRadius: 14},
  dishInfo: {flex: 1, marginLeft: scale(12)},
  titleRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  dishTitle: {color: '#fff', fontWeight: '800', fontSize: moderateScale(17), flex: 1, paddingRight: scale(8)},
  popular: {backgroundColor: 'rgba(216,168,38,0.18)', borderRadius: 999, paddingHorizontal: scale(8), paddingVertical: verticalScale(5)},
  popularText: {color: '#e2be58', fontSize: moderateScale(10), fontWeight: '700'},
  rating: {color: '#f4cb58', marginTop: verticalScale(4), fontSize: moderateScale(11)},
  dishDesc: {color: '#8f9aae', fontSize: moderateScale(12), lineHeight: moderateScale(18), marginTop: verticalScale(6)},
  meta: {color: '#708199', fontSize: moderateScale(11), marginTop: verticalScale(6)},
  price: {color: '#fff', fontSize: moderateScale(24), fontWeight: '800', marginTop: verticalScale(6)},
  addButton: {width: 38, height: 38, borderRadius: 999, backgroundColor: '#214982', alignItems: 'center', justifyContent: 'center', marginLeft: scale(8)},
  addButtonActive: {backgroundColor: theme.colors.gold},
  addButtonText: {color: '#9fd3ff', fontSize: moderateScale(22), fontWeight: '800'},
  addButtonTextActive: {color: '#2f2405', fontSize: moderateScale(16)},
  cartBar: {position: 'absolute', left: scale(12), right: scale(12), backgroundColor: theme.colors.blue, borderRadius: 22, flexDirection: 'row', alignItems: 'center', paddingHorizontal: scale(14), paddingVertical: verticalScale(isSmallScreen ? 14 : 16), shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 14, elevation: 8},
  cartCountWrap: {width: 34, height: 34, borderRadius: 999, backgroundColor: 'rgba(5,11,24,0.22)', alignItems: 'center', justifyContent: 'center'},
  cartCount: {color: '#fff', fontWeight: '800', fontSize: moderateScale(15)},
  cartTextWrap: {flex: 1, marginLeft: scale(12)},
  cartTitle: {color: '#fff', fontSize: moderateScale(15), fontWeight: '800'},
  cartMeta: {color: '#d9ebff', fontSize: moderateScale(11), marginTop: verticalScale(3)},
  cartPrice: {color: '#fff', fontWeight: '800', fontSize: moderateScale(17)},
});
