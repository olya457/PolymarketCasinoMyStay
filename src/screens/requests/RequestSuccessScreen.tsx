import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {Screen} from '../../components/Screen';
import {ActionIcon} from '../../components/Icons';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';
import {useApp} from '../../contexts/AppContext';

type Props = NativeStackScreenProps<RootStackParamList, 'RequestSuccess'>;

export function RequestSuccessScreen({navigation, route}: Props) {
  const {requests} = useApp();
  const item = requests.find(request => request.id === route.params.requestId);

  return (
    <Screen scroll={false} contentStyle={styles.content}>
      <View style={styles.iconWrap}>
        <ActionIcon name="check" color="#10bf79" />
      </View>
      <Text style={styles.title}>Request Submitted</Text>
      <Text style={styles.subtitle}>Our team has received your request and will respond shortly.</Text>
      <View style={styles.card}>
        <View style={styles.row}><Text style={styles.label}>Request ID</Text><Text style={styles.value}>{item?.id}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Room</Text><Text style={styles.value}>{item?.roomNumber}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Category</Text><Text style={styles.value}>{item?.categoryTitle}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Est. Time</Text><Text style={styles.value}>20-35 minutes</Text></View>
      </View>
      <Pressable style={styles.button} onPress={() => navigation.replace('Tabs', {screen: 'Requests'})}>
        <Text style={styles.buttonText}>Back to Requests</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {flexGrow: 1, justifyContent: 'center'},
  iconWrap: {alignItems: 'center', marginBottom: verticalScale(24)},
  title: {color: '#fff', fontSize: moderateScale(30), fontWeight: '800', textAlign: 'center'},
  subtitle: {color: '#8e9aac', fontSize: moderateScale(15), textAlign: 'center', marginTop: verticalScale(10), lineHeight: moderateScale(22)},
  card: {backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 20, padding: scale(16), marginTop: verticalScale(26)},
  row: {flexDirection: 'row', justifyContent: 'space-between', marginTop: verticalScale(12)},
  label: {color: '#76839a'},
  value: {color: '#fff', fontWeight: '700', maxWidth: '55%', textAlign: 'right'},
  button: {marginTop: verticalScale(28), backgroundColor: theme.colors.blue, borderRadius: 999, paddingVertical: verticalScale(16), alignItems: 'center'},
  buttonText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(16)},
});
