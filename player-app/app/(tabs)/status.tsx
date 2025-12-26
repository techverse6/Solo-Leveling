import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { styled } from 'nativewind';
import { Svg, Circle } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { GlowText, StyledText } from '@/components/ui/StyledText';
import { StatCard } from '@/components/ui/StatCard';
import { UnassignedPointsFooter } from '@/components/ui/UnassignedPointsFooter';

const StyledView = styled(View);
const StyledScrollView = styled(ScrollView);

const CircularProgress = ({ size, strokeWidth, progress, level }: { size: number, strokeWidth: number, progress: number, level: number }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <StyledView className="relative" style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          stroke="#1f2937"
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <Circle
          stroke="#00e5ff"
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <StyledView className="absolute inset-0 flex-col items-center justify-center">
        <StyledText className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Level</StyledText>
        <GlowText className="text-4xl font-bold text-white">{level}</GlowText>
      </StyledView>
    </StyledView>
  );
};

const VitalsBar = ({ label, currentValue, maxValue, gradientColors }: { label: string, currentValue: number, maxValue: number, gradientColors: string[] }) => {
    const percentage = (currentValue / maxValue) * 100;
    return (
        <StyledView className="flex-col gap-1.5">
            <StyledView className="flex-row justify-between items-end px-1">
                <StyledText className="text-xs font-bold text-gray-400 tracking-wider">{label}</StyledText>
                <StyledText className="text-xs font-mono text-white">
                    {currentValue.toLocaleString()} <StyledText className="text-gray-500">/ {maxValue.toLocaleString()}</StyledText>
                </StyledText>
            </StyledView>
            <StyledView className="h-2 w-full rounded-sm bg-gray-800 border border-white/5 overflow-hidden">
                <LinearGradient colors={gradientColors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ width: `${percentage}%`, height: '100%' }} />
            </StyledView>
        </StyledView>
    )
}


export default function PlayerDashboardScreen() {
  return (
    <StyledView className="flex-1 bg-background-dark">
      <ScreenHeader title="Player Status" leftIcon="arrow-left" rightIcon="cog" />
      <StyledScrollView className="pt-20" contentContainerStyle={{ paddingBottom: 100 }}>
        <StyledView className="relative z-10 flex-col gap-6 p-6">
          {/* Hero Section */}
          <StyledView className="flex-col items-center justify-center gap-6">
            <StyledView className="text-center space-y-1">
              <StyledText className="text-3xl font-bold tracking-tight text-white uppercase text-center">Sung Jin-Woo</StyledText>
              <StyledText className="text-sm font-medium tracking-[0.15em] text-primary/80 uppercase text-center">Shadow Monarch</StyledText>
            </StyledView>
            <CircularProgress size={192} strokeWidth={8} progress={75} level={75} />
          </StyledView>

          {/* Vitals Section */}
          <StyledView className="flex-col gap-4">
             <VitalsBar label="HP" currentValue={12500} maxValue={12500} gradientColors={['#22c55e', '#06b6d4']} />
             <VitalsBar label="MP" currentValue={850} maxValue={1200} gradientColors={['#06b6d4', '#a855f7']} />
          </StyledView>

          <StyledView className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent my-2" />

          {/* Stats Grid */}
          <StyledView className="grid grid-cols-2 gap-4">
             <StatCard label="Strength" value={185} icon="sword-cross" />
             <StatCard label="Agility" value={140} icon="run-fast" />
             <StatCard label="Sense" value={122} icon="eye" />
             <StatCard label="Vitality" value={120} icon="heart" />
             <StatCard label="Intelligence" value={95} icon="brain" span />
          </StyledView>
        </StyledView>
      </StyledScrollView>
      <UnassignedPointsFooter points={3} />
    </StyledView>
  );
}
