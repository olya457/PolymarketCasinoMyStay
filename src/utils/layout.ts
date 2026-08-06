import {Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');
const guidelineWidth = 393;
const guidelineHeight = 852;

export const scale = (size: number) => (width / guidelineWidth) * size;
export const verticalScale = (size: number) => (height / guidelineHeight) * size;
export const moderateScale = (size: number, factor = 0.45) =>
  size + (scale(size) - size) * factor;

export const screen = {width, height};
export const isSmallScreen = height < 780 || width < 380;
export const contentPadding = isSmallScreen ? scale(10) : scale(12);
export const sectionGap = isSmallScreen ? verticalScale(12) : verticalScale(14);
