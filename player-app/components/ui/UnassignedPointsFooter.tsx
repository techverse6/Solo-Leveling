import React from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);

export const UnassignedPointsFooter = ({ points }: { points: number }) => {
  return (
    <StyledView className="absolute bottom-6 left-6 right-6 z-20">
      <StyledView className="w-full flex-row items-center justify-between bg-black/80 border border-primary text-primary px-4 py-3 rounded backdrop-blur-md shadow-lg shadow-primary/50">
        <StyledView className="flex-row items-center gap-3">
          <StyledView className="relative flex h-3 w-3">
            {/* Ping animation can be added later with Reanimated */}
            <StyledView className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <StyledView className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
          </StyledView>
          <StyledText className="text-primary text-sm font-bold tracking-wider uppercase">Unassigned Points</StyledText>
        </StyledView>
        <StyledText className="text-primary text-lg font-bold">{points}</StyledText>
      </StyledView>
    </StyledView>
  );
};
