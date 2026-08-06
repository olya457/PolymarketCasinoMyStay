import React from 'react';
import Svg, {Circle, Path, Rect} from 'react-native-svg';

export function TabIcon({name, active}: {name: string; active: boolean}) {
  const color = active ? '#3f98ff' : '#6f798c';

  if (name === 'Home') {
    return (
      <Svg width={22} height={22} viewBox="0 0 24 24">
        <Path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" stroke={color} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    );
  }
  if (name === 'Requests') {
    return (
      <Svg width={22} height={22} viewBox="0 0 24 24">
        <Rect x={5} y={4} width={14} height={16} rx={2.5} stroke={color} strokeWidth={1.8} fill="none" />
        <Path d="M8.5 9.5h7M8.5 13h7M8.5 16.5h4.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      </Svg>
    );
  }
  if (name === 'Events') {
    return (
      <Svg width={22} height={22} viewBox="0 0 24 24">
        <Rect x={4.5} y={6} width={15} height={13} rx={2.5} stroke={color} strokeWidth={1.8} fill="none" />
        <Path d="M8 3.8v4M16 3.8v4M4.5 10.5h15" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      </Svg>
    );
  }
  if (name === 'Dining') {
    return (
      <Svg width={22} height={22} viewBox="0 0 24 24">
        <Path d="M7 4v8M10 4v8M7 8h3M16.5 4v16M16.5 4c2 0 3.5 1.7 3.5 4s-1.5 4-3.5 4" stroke={color} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    );
  }
  if (name === 'Parking') {
    return (
      <Svg width={22} height={22} viewBox="0 0 24 24">
        <Rect x={5} y={4} width={14} height={16} rx={2.5} stroke={color} strokeWidth={1.8} fill="none" />
        <Path d="M10 16V8h3.5a2.5 2.5 0 0 1 0 5H10" stroke={color} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    );
  }
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      <Rect x={5} y={4} width={14} height={16} rx={2.5} stroke={color} strokeWidth={1.8} fill="none" />
      <Path d="M8.5 8h7M8.5 12h7M8.5 16h5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}

export function ActionIcon({name, color = '#f4f6fb'}: {name: 'back' | 'share' | 'bookmark' | 'check'; color?: string}) {
  if (name === 'back') {
    return (
      <Svg width={22} height={22} viewBox="0 0 24 24">
        <Path d="m15 5-7 7 7 7" stroke={color} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    );
  }
  if (name === 'share') {
    return (
      <Svg width={22} height={22} viewBox="0 0 24 24">
        <Circle cx={18} cy={5} r={2.3} stroke={color} strokeWidth={1.8} fill="none" />
        <Circle cx={6} cy={12} r={2.3} stroke={color} strokeWidth={1.8} fill="none" />
        <Circle cx={18} cy={19} r={2.3} stroke={color} strokeWidth={1.8} fill="none" />
        <Path d="m8 11 7.7-4.5M8 13l7.7 4.5" stroke={color} strokeWidth={1.8} />
      </Svg>
    );
  }
  if (name === 'bookmark') {
    return (
      <Svg width={22} height={22} viewBox="0 0 24 24">
        <Path d="M7 5.5A1.5 1.5 0 0 1 8.5 4h7A1.5 1.5 0 0 1 17 5.5V20l-5-3-5 3z" stroke={color} strokeWidth={1.8} fill="none" strokeLinejoin="round" />
      </Svg>
    );
  }
  return (
    <Svg width={30} height={30} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={10} stroke={color} strokeWidth={1.8} fill="none" />
      <Path d="m8 12 2.6 2.6L16.5 9" stroke={color} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
