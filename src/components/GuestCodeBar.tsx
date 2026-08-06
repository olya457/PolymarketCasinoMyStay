import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useApp} from '../contexts/AppContext';
import {theme} from '../theme/theme';
import {isSmallScreen, moderateScale, scale, verticalScale} from '../utils/layout';

export function GuestCodeBar() {
  const {guestCode, setCodeExpanded} = useApp();

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.label}>GUEST CODE</Text>
        <Pressable style={styles.button} onPress={() => setCodeExpanded(true)}>
          <Text style={styles.buttonText}>Expand</Text>
        </Pressable>
      </View>
      <View style={styles.bottomRow}>
        <View style={styles.dot} />
        <Text style={styles.code}>{guestCode}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#111b2b',
    borderRadius: 16,
    paddingHorizontal: scale(14),
    paddingVertical: isSmallScreen ? verticalScale(8) : verticalScale(10),
    borderWidth: 1,
    borderColor: theme.colors.line,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    color: '#79869b',
    fontSize: moderateScale(10),
    letterSpacing: 1.4,
    flex: 1,
  },
  button: {
    backgroundColor: '#15355f',
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(7),
    borderRadius: 999,
  },
  buttonText: {
    color: '#82c0ff',
    fontSize: moderateScale(11),
    fontWeight: '700',
  },
  bottomRow: {
    marginTop: verticalScale(2),
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: theme.colors.blue,
    marginRight: scale(8),
  },
  code: {
    color: theme.colors.text,
    fontSize: moderateScale(isSmallScreen ? 16 : 18),
    fontWeight: '700',
  },
});
