import React, {useMemo, useState} from 'react';
import {ImageBackground, Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';

type Props = NativeStackScreenProps<RootStackParamList, 'Order'>;

export function OrderScreen({navigation}: Props) {
  const {cart, catalogs, roomNumber, increaseCart, decreaseCart, placeOrder} = useApp();
  const [room, setRoom] = useState(roomNumber);
  const [notes, setNotes] = useState('');

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const dish = catalogs.dishes.find(entry => entry.id === item.dishId);
        return sum + (dish?.price || 0) * item.quantity;
      }, 0),
    [cart, catalogs.dishes],
  );
  const fee = subtotal * 0.18;
  const tax = subtotal * 0.085;
  const total = subtotal + fee + tax;

  const handleOrder = () => {
    if (!cart.length) {
      navigation.goBack();
      return;
    }
    const order = placeOrder({roomNumber: room, notes});
    navigation.replace('OrderSuccess', {orderId: order.id});
  };

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back to Menu</Text>
      </Pressable>
      <Text style={styles.title}>Your Order</Text>
      {!cart.length ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptyText}>
            Add dishes from the menu to review your selection and place an order.
          </Text>
          <Pressable style={styles.emptyButton} onPress={() => navigation.goBack()}>
            <Text style={styles.emptyButtonText}>Back to Menu</Text>
          </Pressable>
        </View>
      ) : null}
      {cart.map(item => {
        const dish = catalogs.dishes.find(entry => entry.id === item.dishId);
        if (!dish) {
          return null;
        }
        return (
          <View key={item.dishId} style={styles.itemCard}>
            <ImageBackground source={dish.image} style={styles.itemThumb} imageStyle={styles.itemThumbImage} />
            <View style={{flex: 1, marginLeft: scale(12)}}>
              <Text style={styles.itemTitle}>{dish.title}</Text>
              <Text style={styles.itemPrice}>${dish.price.toFixed(2)} each</Text>
              <View style={styles.counter}>
                <Pressable style={styles.counterButton} onPress={() => decreaseCart(dish.id)}>
                  <Text style={styles.counterButtonText}>−</Text>
                </Pressable>
                <Text style={styles.counterValue}>{item.quantity}</Text>
                <Pressable style={styles.counterButton} onPress={() => increaseCart(dish.id)}>
                  <Text style={styles.counterButtonText}>+</Text>
                </Pressable>
              </View>
            </View>
            <Text style={styles.lineTotal}>${(dish.price * item.quantity).toFixed(2)}</Text>
          </View>
        );
      })}
      {cart.length ? <View style={styles.summary}>
        <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Subtotal</Text><Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text></View>
        <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Service fee (18%)</Text><Text style={styles.summaryValue}>${fee.toFixed(2)}</Text></View>
        <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Tax (8.5%)</Text><Text style={styles.summaryValue}>${tax.toFixed(2)}</Text></View>
        <View style={styles.summaryRow}><Text style={styles.totalLabel}>Total</Text><Text style={styles.totalValue}>${total.toFixed(2)}</Text></View>
      </View> : null}
      <Text style={styles.label}>Room Number</Text>
      <TextInput value={room} onChangeText={setRoom} style={styles.input} placeholder="2847" placeholderTextColor="#68788f" />
      <Text style={styles.label}>Delivery Notes</Text>
      <TextInput value={notes} onChangeText={setNotes} style={[styles.input, styles.notes]} placeholder="Leave at door, ring bell, etc." placeholderTextColor="#68788f" multiline />
      <Pressable style={[styles.button, !cart.length && styles.buttonDisabled]} onPress={handleOrder} disabled={!cart.length}>
        <Text style={styles.buttonText}>Place Order · ${total.toFixed(2)}</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: {color: theme.colors.blue, fontWeight: '600', fontSize: moderateScale(16)},
  title: {color: '#fff', fontSize: moderateScale(30), fontWeight: '800'},
  emptyState: {backgroundColor: '#121b2b', borderRadius: 18, borderWidth: 1, borderColor: theme.colors.line, padding: scale(18)},
  emptyTitle: {color: '#fff', fontSize: moderateScale(22), fontWeight: '800'},
  emptyText: {color: '#8f9aae', marginTop: verticalScale(8), lineHeight: moderateScale(22)},
  emptyButton: {marginTop: verticalScale(16), backgroundColor: '#214982', borderRadius: 14, alignItems: 'center', paddingVertical: verticalScale(14)},
  emptyButtonText: {color: '#fff', fontWeight: '700'},
  itemCard: {flexDirection: 'row', alignItems: 'center', backgroundColor: '#121b2b', borderRadius: 18, borderWidth: 1, borderColor: theme.colors.line, padding: scale(12)},
  itemThumb: {width: scale(66), height: scale(66), borderRadius: 12, overflow: 'hidden'},
  itemThumbImage: {borderRadius: 12},
  itemTitle: {color: '#fff', fontWeight: '700'},
  itemPrice: {color: '#7f8c9d', fontSize: moderateScale(12), marginTop: verticalScale(4)},
  counter: {flexDirection: 'row', alignItems: 'center', gap: scale(10), marginTop: verticalScale(10)},
  counterButton: {width: 28, height: 28, borderRadius: 999, backgroundColor: '#1e3554', alignItems: 'center', justifyContent: 'center'},
  counterButtonText: {color: '#82c0ff', fontSize: moderateScale(20), fontWeight: '700'},
  counterValue: {color: '#fff', fontWeight: '800'},
  lineTotal: {color: '#fff', fontWeight: '800', fontSize: moderateScale(18)},
  summary: {backgroundColor: '#121b2b', borderRadius: 18, borderWidth: 1, borderColor: theme.colors.line, padding: scale(16)},
  summaryRow: {flexDirection: 'row', justifyContent: 'space-between', marginTop: verticalScale(10)},
  summaryLabel: {color: '#7f8c9d'},
  summaryValue: {color: '#c8d3e2'},
  totalLabel: {color: '#fff', fontSize: moderateScale(22), fontWeight: '800'},
  totalValue: {color: '#fff', fontSize: moderateScale(24), fontWeight: '800'},
  label: {color: '#fff', fontSize: moderateScale(18), fontWeight: '700'},
  input: {backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 16, paddingHorizontal: scale(16), paddingVertical: verticalScale(16), color: '#fff', fontSize: moderateScale(16)},
  notes: {minHeight: verticalScale(104), textAlignVertical: 'top'},
  button: {backgroundColor: theme.colors.blue, borderRadius: 18, alignItems: 'center', paddingVertical: verticalScale(17)},
  buttonDisabled: {backgroundColor: '#24466f'},
  buttonText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(16)},
});
