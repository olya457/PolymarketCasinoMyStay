import React from 'react';
import {ScrollView, StatusBar, StyleSheet, View, ViewStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {GuestCodeBar} from './GuestCodeBar';
import {GuestCodeModal} from './GuestCodeModal';
import {theme} from '../theme/theme';
import {contentPadding, sectionGap, verticalScale} from '../utils/layout';

export function Screen({
  children,
  scroll = true,
  contentStyle,
  withCode = true,
}: {
  children: React.ReactNode;
  scroll?: boolean;
  contentStyle?: ViewStyle | ViewStyle[];
  withCode?: boolean;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      {scroll ? (
        <ScrollView
          style={styles.root}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            {paddingTop: insets.top + verticalScale(10), paddingBottom: insets.bottom + verticalScale(96)},
            contentStyle,
          ]}>
          {withCode ? <GuestCodeBar /> : null}
          {children}
        </ScrollView>
      ) : (
        <View
          style={[
            styles.content,
            styles.root,
            {paddingTop: insets.top + verticalScale(10), paddingBottom: insets.bottom + verticalScale(96)},
            contentStyle,
          ]}>
          {withCode ? <GuestCodeBar /> : null}
          {children}
        </View>
      )}
      <GuestCodeModal />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    paddingHorizontal: contentPadding,
    gap: sectionGap,
  },
});
