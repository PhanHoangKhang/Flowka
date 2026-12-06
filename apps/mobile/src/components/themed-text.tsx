import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, ThemeColor } from '@/constants/theme';
import { typography } from '@/constants/typography';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ThemeColor;
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();

  return <Text style={[{ color: theme[themeColor ?? 'text'], fontFamily: typography.fontFamily.regular }, styles[type], style]} {...rest} />;
}

const styles = StyleSheet.create({
  small: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: 500,
  },
  smallBold: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: 700,
  },
  default: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: 500,
  },
  title: {
    fontSize: 50,
    fontWeight: 600,
    lineHeight: 54,
  },
  subtitle: {
    fontSize: 34,
    lineHeight: 46,
    fontWeight: 600,
  },
  link: {
    lineHeight: 32,
    fontSize: 16,
  },
  linkPrimary: {
    lineHeight: 32,
    fontSize: 16,
    color: '#C99A00',
  },
  code: {
    fontFamily: Fonts.mono,
    fontWeight: Platform.select({ android: 700 }) ?? 500,
    fontSize: 14,
  },
});
