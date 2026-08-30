import React, {useRef, useState} from 'react';
import {FlatList, ImageBackground, Pressable, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {onboardingSlides} from '../../data/content';
import {theme} from '../../theme/theme';
import {moderateScale, scale, screen, verticalScale} from '../../utils/layout';
import {useApp} from '../../contexts/AppContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

export function OnboardingScreen({navigation}: Props) {
  const [index, setIndex] = useState(0);
  const {finishOnboarding} = useApp();
  const listRef = useRef<FlatList>(null);

  const handleContinue = () => {
    if (index === onboardingSlides.length - 1) {
      finishOnboarding();
      navigation.replace('Tabs');
      return;
    }
    listRef.current?.scrollToIndex({index: index + 1, animated: true});
    setIndex(index + 1);
  };

  const handleSkip = () => {
    finishOnboarding();
    navigation.replace('Tabs');
  };

  return (
    <FlatList
      ref={listRef}
      data={onboardingSlides}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      style={styles.list}
      contentContainerStyle={styles.listContent}
      keyExtractor={item => item.id}
      onMomentumScrollEnd={event => {
        const nextIndex = Math.round(event.nativeEvent.contentOffset.x / screen.width);
        setIndex(nextIndex);
      }}
      renderItem={({item}) => (
        <ImageBackground source={item.image} style={styles.slide} imageStyle={styles.image}>
          <View style={styles.overlay}>
            <View style={styles.header}>
              <View />
              <Pressable style={styles.skip} onPress={handleSkip}>
                <Text style={styles.skipText}>Skip</Text>
              </Pressable>
            </View>
            <View style={styles.bottom}>
              <View style={[styles.tag, {borderColor: item.accent}]}>
                <Text style={[styles.tagText, {color: item.accent}]}>• {item.label}</Text>
              </View>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>
              <View style={styles.actions}>
                <View style={styles.pagination}>
                  {onboardingSlides.map((slide, dotIndex) => (
                    <View
                      key={slide.id}
                      style={[
                        styles.dot,
                        dotIndex === index && {
                          width: scale(18),
                          backgroundColor: slide.accent,
                        },
                      ]}
                    />
                  ))}
                </View>
                <Pressable style={[styles.button, {backgroundColor: item.accent}]} onPress={handleContinue}>
                  <Text style={styles.buttonText}>
                    {index === onboardingSlides.length - 1 ? 'Get Started' : 'Continue'}
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </ImageBackground>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: '#0b1f17',
  },
  listContent: {
    flexGrow: 1,
  },
  slide: {
    width: screen.width,
    height: screen.height,
    backgroundColor: '#0b1f17',
  },
  image: {
    resizeMode: 'cover',
    backgroundColor: '#0b1f17',
  },
  overlay: {
    flex: 1,
    paddingTop: verticalScale(58),
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(52),
    justifyContent: 'space-between',
    backgroundColor: 'rgba(11,31,23,0.5)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skip: {
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(8),
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  skipText: {
    color: '#d6ddeb',
    fontWeight: '600',
  },
  bottom: {
    gap: verticalScale(14),
  },
  tag: {
    alignSelf: 'flex-start',
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(8),
    borderRadius: 999,
    backgroundColor: 'rgba(18,49,38,0.76)',
    borderWidth: 1,
  },
  tagText: {
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  title: {
    color: '#fff',
    fontSize: moderateScale(30),
    fontWeight: '800',
    lineHeight: moderateScale(34),
    maxWidth: '86%',
  },
  description: {
    color: '#d0d7e6',
    fontSize: moderateScale(16),
    lineHeight: moderateScale(24),
    maxWidth: '90%',
  },
  actions: {
    marginTop: verticalScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pagination: {
    flexDirection: 'row',
    gap: scale(6),
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  button: {
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(22),
    borderRadius: 18,
    minWidth: scale(110),
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: moderateScale(15),
  },
});
