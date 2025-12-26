import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { styled } from 'nativewind';
import { Svg, Line, Polygon } from 'react-native-svg';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { GlowText, StyledText } from '@/components/ui/StyledText';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const StyledView = styled(View);
const StyledScrollView = styled(ScrollView);
const StyledTouchableOpacity = styled(TouchableOpacity);

const Hexagon = ({ size, color, borderColor, icon, label, selected, level }: { size: number, color: string, borderColor: string, icon?: React.ComponentProps<typeof MaterialCommunityIcons>['name'], label?: string, selected?: boolean, level?: string }) => {
    const points = [
        `${size / 2},0`,
        `${size},${size / 4}`,
        `${size},${size * 3 / 4}`,
        `${size / 2},${size}`,
        `0,${size * 3 / 4}`,
        `0,${size / 4}`,
    ].join(' ');

    return (
        <StyledView className="items-center">
            {selected && <StyledView className="absolute -inset-2 border border-primary/50 rounded-full" />}
            <Svg height={size} width={size}>
                <Polygon points={points} fill={color} stroke={borderColor} strokeWidth="2" />
            </Svg>
            {icon && <MaterialCommunityIcons name={icon} size={size / 2} color="white" style={{ position: 'absolute', top: size / 4, left: size / 4 }} />}
            {level && <StyledView className="absolute -top-6 bg-primary text-black text-[9px] font-bold px-1.5 py-0.5 rounded-sm"><StyledText className="text-black text-[9px] font-bold">{level}</StyledText></StyledView>}
            {label && <StyledText className="mt-2 text-[10px] font-bold tracking-wider text-primary">{label}</StyledText>}
        </StyledView>
    );
}


export default function SkillConstellationScreen() {
  return (
    <StyledView className="flex-1 bg-background-dark">
      <ScreenHeader title="Constellation" leftIcon="arrow-left" rightIcon="cog" />
      <StyledView className="px-4 py-2 pt-20">
          <StyledView className="flex-row gap-2">
              <StyledView className="flex-1 flex-col items-center justify-center p-2 rounded bg-surface-dark/60 border border-white/10">
                  <StyledText className="text-primary text-xl font-bold leading-none">12</StyledText>
                  <StyledText className="text-[10px] text-gray-400 tracking-wider">LEVEL</StyledText>
              </StyledView>
              <StyledView className="flex-1 flex-col items-center justify-center p-2 rounded bg-surface-dark/60 border border-primary/30">
                  <StyledText className="text-white text-xl font-bold leading-none">5</StyledText>
                  <StyledText className="text-[10px] text-primary tracking-wider">SKILL PTS</StyledText>
              </StyledView>
              <StyledView className="flex-1 flex-col items-center justify-center p-2 rounded bg-surface-dark/60 border border-blue-500/30">
                  <StyledText className="text-blue-200 text-xl font-bold leading-none">150</StyledText>
                  <StyledText className="text-[10px] text-blue-400 tracking-wider">MANA</StyledText>
              </StyledView>
          </StyledView>
      </StyledView>
      <StyledView className="flex-grow relative w-full">
            <Svg height="100%" width="100%" style={{ position: 'absolute' }}>
                <Line x1="50%" y1="50%" x2="25%" y2="50%" stroke="#4a5568" strokeWidth="2" strokeDasharray="5,5" />
                <Line x1="50%" y1="50%" x2="75%" y2="37.5%" stroke="#00e5ff" strokeWidth="2" />
                <Line x1="50%" y1="50%" x2="70%" y2="70%" stroke="#00e5ff" strokeWidth="2" />
            </Svg>
            <StyledView className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Hexagon size={64} color="#0f2123" borderColor="#00e5ff" icon="weather-sunny" label="AWAKENING" />
            </StyledView>
            <StyledView className="absolute top-1/2 left-[25%] -translate-x-1/2 -translate-y-1/2">
                <Hexagon size={56} color="#1a202c" borderColor="#4a5568" icon="shield" label="IRON SKIN" />
            </StyledView>
            <StyledView className="absolute top-[37.5%] left-[75%] -translate-x-1/2 -translate-y-1/2">
                <Hexagon size={64} color="rgba(0, 229, 255, 0.2)" borderColor="#00e5ff" icon="run-fast" selected level="LV. 1" />
            </StyledView>
            <StyledView className="absolute top-[70%] left-[70%] -translate-x-1/2 -translate-y-1/2">
                <Hexagon size={56} color="#0f2123" borderColor="#00e5ff" icon="sword" label="STRIKE" />
            </StyledView>
      </StyledView>
      <GlassPanel className="absolute bottom-0 left-0 right-0 m-4 p-5">
        <StyledView className="flex-row gap-4">
            <StyledView className="w-20 h-20 rounded bg-black/50 border border-primary/30 items-center justify-center">
                <MaterialCommunityIcons name="run-fast" size={40} color="#00e5ff" />
            </StyledView>
            <StyledView className="flex-1">
                <StyledView className="flex-row items-center gap-2">
                    <GlowText className="text-xl font-bold tracking-wide">[SPRINT]</GlowText>
                    <StyledText className="text-xs text-primary bg-primary/10 px-1 rounded border border-primary/20">Lv.1</StyledText>
                </StyledView>
                <StyledText className="text-gray-400 text-xs font-light leading-relaxed mt-1">
                    Channels mana into the legs to drastically increase movement speed.
                </StyledText>
                <StyledView className="mt-2 flex-row items-center gap-3">
                    <StyledView className="flex-row items-center gap-1 text-xs text-blue-300">
                        <MaterialCommunityIcons name="flash" size={14} color="#7dd3fc" />
                        <StyledText className="text-xs text-blue-300">5 MP/sec</StyledText>
                    </StyledView>
                    <StyledView className="flex-row items-center gap-1 text-xs text-emerald-400">
                        <MaterialCommunityIcons name="arrow-top-right" size={14} color="#34d399" />
                        <StyledText className="text-xs text-emerald-400">+30% Speed</StyledText>
                    </StyledView>
                </StyledView>
            </StyledView>
        </StyledView>
        <StyledView className="mt-4">
            <StyledTouchableOpacity className="group w-full flex-row items-center justify-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/50 px-6 py-2.5 rounded">
                <MaterialCommunityIcons name="arrow-up-bold" size={14} color="#00e5ff" />
                <StyledText className="text-sm font-bold tracking-wider text-primary">UPGRADE</StyledText>
                <StyledText className="ml-1 text-xs font-normal opacity-70 bg-black/30 px-1.5 py-0.5 rounded text-primary">(2 SP)</StyledText>
            </StyledTouchableOpacity>
        </StyledView>
      </GlassPanel>
    </StyledView>
  );
}
