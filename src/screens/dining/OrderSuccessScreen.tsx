import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderSuccess'>;

export function OrderSuccessScreen({navigation, route}: Props) {
  const {latestOrder, catalogs} = useApp();
  const order = latestOrder;
  const firstItem = catalogs.dishes.find(item => item.id === order?.items[0]?.dishId);

  return (
    <Screen>
      <Text style={styles.title}>Order Placed!</Text>
      <Text style={styles.subtitle}>Your order is being prepared.</Text>
      <View style={styles.card}>
        <View style={styles.row}><Text style={styles.label}>Order No.</Text><Text style={styles.value}>{route.params.orderId}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Room</Text><Text style={styles.value}>{order?.roomNumber}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Est. Delivery</Text><Text style={styles.value}>{order?.estDelivery}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Payment</Text><Text style={styles.value}>Charged to Room</Text></View>
        <View style={styles.row}><Text style={styles.totalLabel}>Total</Text><Text style={styles.totalValue}>${order?.total.toFixed(2)}</Text></View>
      </View>
      <View style={styles.timeline}>
        {['Confirmed', 'Preparing', 'Ready', 'Out for Delivery', 'Delivered'].map((item, index) => (
          <View key={item} style={styles.timelineRow}>
            <View style={[styles.timelineDot, index < 3 && styles.timelineDotActive]} />
            <View style={{flex: 1}}>
              <Text style={[styles.timelineTitle, index < 3 && styles.timelineTitleActive]}>{item}</Text>
              {index === 2 ? <Text style={styles.timelineSub}>Kitchen is preparing your order...</Text> : null}
            </View>
          </View>
        ))}
      </View>
      {firstItem ? (
        <View style={styles.itemCard}>
          <Text style={styles.itemHeader}>Your Order</Text>
          <View style={styles.row}><Text style={styles.value}>{firstItem.title}</Text><Text style={styles.value}>${firstItem.price.toFixed(2)}</Text></View>
        </View>
      ) : null}
      <Pressable style={styles.backButton} onPress={() => navigation.replace('Tabs', {screen: 'Dining'})}>
        <Text style={styles.backButtonText}>Back to Menu</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {color: '#fff', fontSize: moderateScale(30), fontWeight: '800'},
  subtitle: {color: '#8f9aae'},
  card: {backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 18, padding: scale(16)},
  row: {flexDirection: 'row', justifyContent: 'space-between', marginTop: verticalScale(12)},
  label: {color: '#76839a'},
  value: {color: '#fff', fontWeight: '700', maxWidth: '55%', textAlign: 'right'},
  totalLabel: {color: '#fff', fontWeight: '800', fontSize: moderateScale(22)},
  totalValue: {color: '#fff', fontWeight: '800', fontSize: moderateScale(24)},
  timeline: {backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 18, padding: scale(16)},
  timelineRow: {flexDirection: 'row', alignItems: 'flex-start', gap: scale(10), marginTop: verticalScale(12)},
  timelineDot: {width: 12, height: 12, borderRadius: 999, backgroundColor: '#3d4657', marginTop: verticalScale(4)},
  timelineDotActive: {backgroundColor: '#18c67f'},
  timelineTitle: {color: '#6f798c', fontWeight: '700'},
  timelineTitleActive: {color: '#18c67f'},
  timelineSub: {color: '#7f8c9d', marginTop: verticalScale(4), fontSize: moderateScale(12)},
  itemCard: {backgroundColor: '#121b2b', borderRadius: 18, borderWidth: 1, borderColor: theme.colors.line, padding: scale(16)},
  itemHeader: {color: '#fff', fontWeight: '700', marginBottom: verticalScale(6)},
  backButton: {borderWidth: 1, borderColor: theme.colors.line, borderRadius: 16, alignItems: 'center', paddingVertical: verticalScale(16)},
  backButtonText: {color: '#d6dcea', fontWeight: '700'},
});
