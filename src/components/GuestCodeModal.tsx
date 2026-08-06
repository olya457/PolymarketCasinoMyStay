import React from 'react';
import {Modal, Pressable, StyleSheet, Text, View} from 'react-native';
import {useApp} from '../contexts/AppContext';
import {theme} from '../theme/theme';
import {moderateScale, scale, verticalScale} from '../utils/layout';

export function GuestCodeModal() {
  const {guestCode, codeExpanded, setCodeExpanded} = useApp();

  return (
    <Modal visible={codeExpanded} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.caption}>GUEST VERIFICATION CODE</Text>
          <Text style={styles.code}>{guestCode}</Text>
          <Text style={styles.note}>For reception desk use only</Text>
          <Text style={styles.description}>
            Present this screen at the front desk for instant check-in and
            verification. Code refreshes every 30s.
          </Text>
          <Pressable style={styles.button} onPress={() => setCodeExpanded(false)}>
            <Text style={styles.buttonText}>Dismiss</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2,8,20,0.92)',
    justifyContent: 'center',
    padding: scale(24),
  },
  card: {
    alignItems: 'center',
    paddingHorizontal: scale(20),
  },
  caption: {
    color: '#c9ced8',
    letterSpacing: 2,
    fontSize: moderateScale(12),
  },
  code: {
    marginTop: verticalScale(12),
    color: theme.colors.text,
    fontSize: moderateScale(30),
    fontWeight: '800',
  },
  note: {
    marginTop: verticalScale(8),
    color: theme.colors.textMuted,
    fontSize: moderateScale(12),
  },
  description: {
    marginTop: verticalScale(18),
    color: theme.colors.textMuted,
    fontSize: moderateScale(15),
    textAlign: 'center',
    lineHeight: moderateScale(24),
  },
  button: {
    marginTop: verticalScale(28),
    backgroundColor: theme.colors.blue,
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(36),
    borderRadius: 999,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: moderateScale(17),
  },
});
