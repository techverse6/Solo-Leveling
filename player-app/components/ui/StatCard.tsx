import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { styled } from 'nativewind';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { GlowText } from './StyledText';

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  onPress?: () => void;
  span?: boolean;
}

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

export const StatCard = ({ label, value, icon, onPress, span }: StatCardProps) => {
  return (
    <StyledView
      className={`group relative flex-col justify-between p-4 rounded bg-[#1a1d24]/40 border border-white/10 hover:border-primary/50 transition-all duration-300 ${
        span ? 'col-span-2' : ''
      }`}
      style={styles.glowBorder}>
      <View className="flex-row justify-between items-start mb-2">
        <StyledText className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold group-hover:text-primary transition-colors">
          {label}
        </StyledText>
        <MaterialCommunityIcons name={icon} size={16} color="rgba(0, 229, 255, 0.3)" />
      </View>
      <View className="flex-row items-end justify-between">
        <GlowText className="text-2xl font-bold text-white tabular-nums group-hover:glow-text transition-all">
          {value}
        </GlowText>
        <StyledTouchableOpacity
          onPress={onPress}
          className="flex items-center justify-center h-8 w-8 rounded bg-primary/10 hover:bg-primary hover:text-black text-primary border border-primary/30 transition-all duration-200">
          <MaterialCommunityIcons name="plus" size={14} color="#00e5ff" />
        </StyledTouchableOpacity>
      </View>
    </StyledView>
  );
};

const styles = StyleSheet.create({
  glowBorder: {
    shadowColor: 'rgba(0, 229, 255, 0.2)',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 15,
    shadowOpacity: 0.2,
  },
});
