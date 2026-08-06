import React, {useEffect, useRef} from 'react';
import {Animated, ViewStyle} from 'react-native';

export function FadeInView({
  children,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  style?: ViewStyle | ViewStyle[];
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(18)).current;
  const scaleValue = useRef(new Animated.Value(0.98)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 520,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 520,
        delay,
        useNativeDriver: true,
      }),
      Animated.spring(scaleValue, {
        toValue: 1,
        delay,
        useNativeDriver: true,
        damping: 14,
        stiffness: 130,
      }),
    ]).start();
  }, [delay, opacity, scaleValue, translateY]);

  return (
    <Animated.View style={[style, {opacity, transform: [{translateY}, {scale: scaleValue}]}]}>
      {children}
    </Animated.View>
  );
}
