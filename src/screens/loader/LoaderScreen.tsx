import React, {useEffect, useRef} from 'react';
import {Animated, Image, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {WebView} from 'react-native-webview';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {theme} from '../../theme/theme';
import {moderateScale, scale, screen, verticalScale} from '../../utils/layout';

type Props = NativeStackScreenProps<RootStackParamList, 'Loader'>;

export function LoaderScreen({navigation}: Props) {
  const logoScale = useRef(new Animated.Value(0.92)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.timing(logoScale, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(logoScale, {
          toValue: 1.02,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    const timer = setTimeout(() => navigation.replace('Onboarding'), 4000);
    return () => clearTimeout(timer);
  }, [logoOpacity, logoScale, navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.stars} />
      <Animated.View style={[styles.logoWrap, {opacity: logoOpacity, transform: [{scale: logoScale}]}]}>
        <View style={styles.logoCard}>
          <Image
            source={require('../../assets/иконки.png')}
            resizeMode="contain"
            style={styles.logo}
          />
        </View>
        <Text style={styles.title}>POLYMARKET</Text>
        <Text style={styles.subtitle}>Casino Hotel</Text>
      </Animated.View>
      <View style={styles.webviewWrap}>
        <WebView
          originWhitelist={['*']}
          scrollEnabled={false}
          source={{
            html: `
              <html>
                <body style="margin:0;background:transparent;overflow:hidden;">
                  <div style="position:absolute;inset:0;background:radial-gradient(circle at center,#2e79ff 0%,rgba(46,121,255,0.1) 22%,transparent 58%);filter:blur(10px);"></div>
                  <div style="position:absolute;left:50%;top:55%;width:300px;height:300px;transform:translate(-50%,-50%);border-radius:50%;border:2px solid rgba(63,152,255,0.35);animation:pulse 2s ease-in-out infinite;"></div>
                  <div style="position:absolute;left:50%;top:55%;width:220px;height:220px;transform:translate(-50%,-50%);border-radius:50%;border:2px solid rgba(63,152,255,0.55);animation:pulse 2s 0.3s ease-in-out infinite;"></div>
                  <div style="position:absolute;left:50%;top:55%;width:140px;height:140px;transform:translate(-50%,-50%);border-radius:50%;border:2px solid rgba(216,168,38,0.65);animation:pulse 2s 0.6s ease-in-out infinite;"></div>
                  <style>
                    @keyframes pulse {
                      0% {opacity:.3; transform:translate(-50%,-50%) scale(.75);}
                      50% {opacity:1; transform:translate(-50%,-50%) scale(1);}
                      100% {opacity:.2; transform:translate(-50%,-50%) scale(1.25);}
                    }
                  </style>
                </body>
              </html>`,
          }}
          style={styles.webview}
        />
      </View>
      <View style={styles.footer}>
        <View style={styles.loaderTrack}>
          <Animated.View style={styles.loaderFill} />
        </View>
        <Text style={styles.footerText}>INITIALIZING LUXURY SUITE</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(24),
  },
  stars: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: '#050b18',
  },
  logoWrap: {
    alignItems: 'center',
    zIndex: 2,
  },
  logoCard: {
    width: Math.min(screen.width * 0.8, 320),
    height: Math.min(screen.width * 0.8, 320),
    borderRadius: 34,
    backgroundColor: '#0a1730',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#69b8ff',
    shadowOpacity: 0.45,
    shadowRadius: 35,
  },
  logo: {
    width: '78%',
    height: '78%',
  },
  title: {
    marginTop: verticalScale(32),
    color: theme.colors.text,
    fontSize: moderateScale(28),
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  subtitle: {
    marginTop: verticalScale(8),
    color: '#9f9cab',
    fontSize: moderateScale(16),
    fontStyle: 'italic',
    letterSpacing: 3,
  },
  webviewWrap: {
    position: 'absolute',
    bottom: 60,
    width: '100%',
    height: screen.height * 0.34,
  },
  webview: {
    backgroundColor: 'transparent',
  },
  footer: {
    position: 'absolute',
    bottom: verticalScale(62),
    alignItems: 'center',
  },
  loaderTrack: {
    width: scale(116),
    height: 3,
    backgroundColor: '#22304b',
    borderRadius: 999,
    overflow: 'hidden',
  },
  loaderFill: {
    width: '62%',
    height: '100%',
    backgroundColor: theme.colors.gold,
  },
  footerText: {
    marginTop: verticalScale(18),
    color: '#747e8f',
    fontSize: moderateScale(11),
    letterSpacing: 2.2,
  },
});
