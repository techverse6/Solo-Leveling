import { View, ViewProps } from 'react-native';
import { styled } from 'nativewind';
import { BlurView } from 'expo-blur';

const StyledView = styled(View);

export const GlassPanel = (props: ViewProps) => {
  return (
    <BlurView intensity={50} tint="dark">
      <StyledView
        {...props}
        className={`bg-glass-dark border border-glass-border p-4 shadow-neon-sm ${props.className}`}
      />
    </BlurView>
  );
};
