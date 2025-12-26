import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { LinearGradient } from 'expo-linear-gradient';

interface ProgressBarProps {
  label: string;
  currentValue: number;
  maxValue: number;
  gradientColors: string[];
  showValue?: boolean;
}

const StyledView = styled(View);
const StyledText = styled(Text);

export const ProgressBar = ({
  label,
  currentValue,
  maxValue,
  gradientColors,
  showValue = true,
}: ProgressBarProps) => {
  const percentage = (currentValue / maxValue) * 100;

  return (
    <StyledView className="flex-col gap-1.5">
      <View className="flex-row justify-between items-end px-1">
        <StyledText className="text-xs font-bold text-gray-400 tracking-wider">{label}</StyledText>
        {showValue && (
          <StyledText className="text-xs font-mono text-white">
            {currentValue} <StyledText className="text-gray-500">/ {maxValue}</StyledText>
          </StyledText>
        )}
      </View>
      <StyledView className="h-2 w-full rounded-sm bg-gray-800 border border-white/5 overflow-hidden">
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ width: `${percentage}%`, height: '100%' }}
        />
      </StyledView>
    </StyledView>
  );
};
