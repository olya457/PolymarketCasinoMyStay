import React from 'react';
import {ImageBackground, Pressable, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';

type Props = NativeStackScreenProps<RootStackParamList, 'DiningDetails'>;

export function DiningDetailsScreen({navigation, route}: Props) {
  const {catalogs, addToCart} = useApp();
  const dish = catalogs.dishes.find(item => item.id === route.params.dishId) || catalogs.dishes[0];

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>
      <ImageBackground source={dish.image} style={styles.image} imageStyle={styles.imageStyle} />
      <View style={styles.row}>
        <Text style={styles.title}>{dish.title}</Text>
        <Text style={styles.price}>${dish.price}</Text>
      </View>
      <Text style={styles.rating}>★★★★★ 4.9</Text>
      <Text style={styles.meta}>{dish.prep} · 620 kcal</Text>
      <Text style={styles.description}>{dish.description}</Text>
      <View style={styles.group}>
        <Text style={styles.groupLabel}>Ingredients</Text>
        <View style={styles.pills}>
          {dish.ingredients.map(item => (
            <View key={item} style={styles.pill}>
              <Text style={styles.pillText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.group}>
        <Text style={styles.groupLabel}>Allergens</Text>
        <View style={styles.allergenCard}>
          <Text style={styles.allergenText}>None</Text>
        </View>
      </View>
      <Pressable
        style={styles.button}
        onPress={() => {
          addToCart(dish.id);
          navigation.navigate('Order');
        }}>
        <Text style={styles.buttonText}>Add to Order</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: {color: theme.colors.blue, fontWeight: '600', fontSize: moderateScale(16)},
  image: {height: verticalScale(250), borderRadius: 24, overflow: 'hidden'},
  imageStyle: {borderRadius: 24},
  row: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start'},
  title: {color: '#fff', fontSize: moderateScale(28), fontWeight: '800', flex: 1, paddingRight: scale(12)},
  price: {color: '#fff', fontSize: moderateScale(30), fontWeight: '800'},
  rating: {color: '#f4cb58', marginTop: verticalScale(8)},
  meta: {color: '#7c8aa2', marginTop: verticalScale(6)},
  description: {color: '#a5b0c0', marginTop: verticalScale(12), lineHeight: moderateScale(24), fontSize: moderateScale(16)},
  group: {marginTop: verticalScale(10)},
  groupLabel: {color: '#7d8aa2', textTransform: 'uppercase', fontSize: moderateScale(12)},
  pills: {flexDirection: 'row', flexWrap: 'wrap', gap: scale(8), marginTop: verticalScale(10)},
  pill: {backgroundColor: '#121b2b', borderRadius: 12, paddingHorizontal: scale(10), paddingVertical: verticalScale(8), borderWidth: 1, borderColor: theme.colors.line},
  pillText: {color: '#b8c4d5', fontSize: moderateScale(12)},
  allergenCard: {marginTop: verticalScale(10), backgroundColor: '#121b2b', borderRadius: 16, padding: scale(14), borderWidth: 1, borderColor: theme.colors.line},
  allergenText: {color: '#fff'},
  button: {marginTop: verticalScale(14), backgroundColor: theme.colors.blue, borderRadius: 18, alignItems: 'center', paddingVertical: verticalScale(17)},
  buttonText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(16)},
});
