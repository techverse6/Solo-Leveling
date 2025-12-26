import { Text, TextProps, StyleSheet } from 'react-native';
import { styled } from 'nativewind';

const StyledTextBase = (props: TextProps) => {
  return <Text {...props} />;
};

export const StyledText = styled(StyledTextBase, 'font-display text-white');

export const GlowText = (props: TextProps) => {
  return <StyledText {...props} style={[styles.glow, props.style]} />;
};

const styles = StyleSheet.create({
  glow: {
    textShadowColor: 'rgba(0, 229, 255, 0.7)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
});
