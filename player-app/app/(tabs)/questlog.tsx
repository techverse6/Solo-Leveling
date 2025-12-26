import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, Pressable } from 'react-native';
import { styled } from 'nativewind';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Checkbox } from '@/components/ui/Checkbox';

const StyledView = styled(View);
const StyledScrollView = styled(ScrollView);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

const QuestItem = ({ title, status, current, max, unit, categoryIcon, category, progress }: { title: string, status: string, current: number, max: number, unit: string, categoryIcon: React.ComponentProps<typeof MaterialCommunityIcons>['name'], category: string, progress: number }) => {
    return (
        <GlassPanel className="group hover:bg-primary/5 transition-colors">
            <StyledView className="absolute -left-[1px] top-0 bottom-0 w-1 bg-primary" />
            <StyledView className="flex-row justify-between items-start mb-3">
                <StyledView className="flex-col">
                    <StyledText className="text-xs text-primary/80 tracking-widest mb-1 font-mono">{status}</StyledText>
                    <StyledText className="text-white font-bold text-lg tracking-wide group-hover:text-primary transition-colors">{title}</StyledText>
                </StyledView>
                <StyledView className="text-right">
                    <StyledText className="text-2xl font-bold text-white font-mono">{current}</StyledText>
                    <StyledText className="text-sm text-gray-500 font-mono">/{max}{unit}</StyledText>
                </StyledView>
            </StyledView>
            <ProgressBar label="" currentValue={progress} maxValue={100} gradientColors={['#00e5ff']} showValue={false} />
            <StyledView className="flex-row justify-between items-center mt-3">
                <StyledView className="flex-row items-center gap-2 text-xs text-gray-400">
                    <MaterialCommunityIcons name={categoryIcon} size={14} color="#9ca3af" />
                    <StyledText className="text-xs text-gray-400">{category}</StyledText>
                </StyledView>
                <Checkbox />
            </StyledView>
        </GlassPanel>
    )
}


const PenaltyZone = () => {
    return (
        <StyledView className="absolute bottom-0 left-0 w-full bg-danger/10 backdrop-blur-xl border-t border-danger shadow-neon-red z-30 pb-6 pt-4 px-4">
            <StyledView className="relative flex-col items-center justify-center text-center">
                <StyledView className="flex-row items-center gap-2 mb-1">
                    <MaterialCommunityIcons name="alert" size={18} color="#FF003C" />
                    <StyledText className="text-danger font-bold text-xs tracking-[0.1em] uppercase">Penalty Quest Imminent</StyledText>
                    <MaterialCommunityIcons name="alert" size={18} color="#FF003C" />
                </StyledView>
                <StyledText className="text-xs text-danger/70 mb-2">Failure to complete daily quest will result in penalty.</StyledText>
                <StyledView className="bg-black/60 border border-danger text-danger px-6 py-2 rounded">
                    <StyledText className="text-3xl font-mono font-bold tracking-widest text-danger">03:45:12</StyledText>
                </StyledView>
            </StyledView>
        </StyledView>
    )
}

export default function QuestLogScreen() {
  return (
    <StyledView className="flex-1 bg-background-dark">
      <ScreenHeader title="Player Log" leftIcon="menu" rightIcon="cog" />
      <StyledView className="pt-20">
        <StyledView className="flex-row px-4 pt-4 pb-2 gap-4">
            <StyledTouchableOpacity className="flex-1 group relative overflow-hidden bg-primary/10 border border-primary text-primary py-3 px-2">
                <StyledText className="text-sm font-bold tracking-widest text-center group-hover:scale-105 transition-transform">DAILY QUESTS</StyledText>
            </StyledTouchableOpacity>
            <StyledTouchableOpacity className="flex-1 group relative overflow-hidden bg-white/5 border border-white/10 text-gray-500 py-3 px-2">
                <StyledText className="text-sm font-bold tracking-widest text-center">SIDE STORY</StyledText>
            </StyledTouchableOpacity>
        </StyledView>
        <StyledView className="px-6 py-4">
            <StyledView className="flex-row items-baseline justify-between mb-1">
                <StyledText className="text-white text-2xl font-bold tracking-wide">QUEST #001</StyledText>
                <StyledText className="text-primary text-xs font-mono border border-primary/50 px-2 py-0.5 rounded bg-primary/10">ACTIVE</StyledText>
            </StyledView>
            <StyledText className="text-gray-400 text-xs tracking-wider uppercase mb-2">Goal: Prepare to become strong</StyledText>
        </StyledView>
      </StyledView>
      <StyledScrollView className="flex-1 px-4 pb-24 space-y-4" contentContainerStyle={{ paddingBottom: 150 }}>
        <QuestItem title="PUSH-UPS" status="[INCOMPLETE]" current={50} max={100} unit="" categoryIcon="weight-lifter" category="Strength Training" progress={50} />
        <QuestItem title="CURL-UPS" status="[INCOMPLETE]" current={20} max={100} unit="" categoryIcon="human-handsup" category="Core Stability" progress={20} />
        <QuestItem title="SQUATS" status="[INCOMPLETE]" current={0} max={100} unit="" categoryIcon="run" category="Leg Power" progress={0} />
        <QuestItem title="RUNNING" status="[INCOMPLETE]" current={3.5} max={10} unit="km" categoryIcon="run-fast" category="Endurance" progress={35} />
        <StyledView className="mt-6 pt-4 border-t border-dashed border-white/20">
            <StyledText className="text-center text-primary text-xs uppercase tracking-[0.2em] mb-4">Rewards upon completion</StyledText>
            <StyledView className="flex-row justify-center gap-3">
                <StyledView className="bg-black/40 border border-primary/30 p-2 w-20 flex-col items-center gap-1 rounded">
                    <MaterialCommunityIcons name="heart-flash" size={24} color="#00e5ff" />
                    <StyledText className="text-[10px] text-white text-center leading-tight">Status Recovery</StyledText>
                </StyledView>
                <StyledView className="bg-black/40 border border-primary/30 p-2 w-20 flex-col items-center gap-1 rounded">
                    <MaterialCommunityIcons name="arrow-up-bold-box-outline" size={24} color="#00e5ff" />
                    <StyledText className="text-[10px] text-white text-center leading-tight">Stat Points +3</StyledText>
                </StyledView>
                <StyledView className="bg-black/40 border border-primary/30 p-2 w-20 flex-col items-center gap-1 rounded">
                    <MaterialCommunityIcons name="treasure-chest" size={24} color="#00e5ff" />
                    <StyledText className="text-[10px] text-white text-center leading-tight">Loot Box x1</StyledText>
                </StyledView>
            </StyledView>
        </StyledView>
      </StyledScrollView>
      <PenaltyZone />
    </StyledView>
  );
}
