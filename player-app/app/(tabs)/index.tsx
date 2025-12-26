import React from 'react';
import { ScrollView, View, Text, ImageBackground, Image } from 'react-native';
import { styled } from 'nativewind';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const StyledView = styled(View);
const StyledScrollView = styled(ScrollView);
const StyledText = styled(Text);
const StyledImageBackground = styled(ImageBackground);

const JobPanel = () => {
    return (
        <StyledView className="relative w-full overflow-hidden rounded-md job-panel p-5 shadow-neon-purple">
            <StyledView className="flex-row justify-between items-center border-b border-purple-500/30 pb-2">
                <StyledView className="flex-row items-center gap-2">
                    <MaterialCommunityIcons name="alert-circle-outline" size={14} color="#a78bfa" />
                    <StyledText className="text-purple-300 text-xs font-bold tracking-[0.2em]">SYSTEM ALERT</StyledText>
                </StyledView>
                <StyledText className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-900/50 text-purple-200 border border-purple-500/30">CLASS PROMOTION</StyledText>
            </StyledView>
            <StyledView className="flex-row gap-4 items-center mt-4">
                <StyledView className="shrink-0 relative w-20 h-20 rounded border border-purple-500/40 bg-black/60 items-center justify-center">
                    <MaterialCommunityIcons name="lock" size={40} color="#a78bfa" />
                </StyledView>
                <StyledView className="flex-col gap-1 w-full">
                    <StyledText className="text-white text-xl font-bold leading-tight tracking-tight">JOB CHANGE QUEST</StyledText>
                    <StyledView className="flex-row items-center gap-2 mb-1">
                        <StyledText className="text-gray-400 text-xs font-mono uppercase">Status:</StyledText>
                        <StyledText className="text-red-400 text-xs font-bold tracking-wide">LOCKED</StyledText>
                        <StyledText className="text-gray-500 text-[10px] ml-auto">(Req. Lv. 40)</StyledText>
                    </StyledView>
                    <StyledView className="relative w-full h-3 bg-gray-900/80 rounded border border-gray-700 overflow-hidden">
                        <LinearGradient colors={['#5b21b6', '#9333ea']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ width: '62%', height: '100%' }} />
                        <StyledView className="absolute inset-0 items-center justify-center">
                            <StyledText className="text-[9px] font-bold text-white tracking-wider">LV. 25 / 40</StyledText>
                        </StyledView>
                    </StyledView>
                </StyledView>
            </StyledView>
        </StyledView>
    )
}

const InventorySlot = ({ item, empty, newItem }: { item?: { image: any, quantity?: number }, empty?: boolean, newItem?: boolean }) => {
    return (
        <StyledView className={`aspect-square rounded-sm ${empty ? 'slot-empty' : 'slot-filled'}`}>
            {item && (
                <StyledImageBackground source={item.image} className="w-full h-full p-2" resizeMode="contain">
                    {item.quantity && <StyledText className="absolute bottom-0 right-0 bg-black/80 text-white text-[10px] px-1.5 py-0.5 font-mono font-bold">{item.quantity}</StyledText>}
                    {newItem && <StyledView className="absolute top-1 left-1 w-1.5 h-1.5 bg-system-gold rounded-full shadow-neon-gold" />}
                </StyledImageBackground>
            )}
        </StyledView>
    )
}


export default function InventoryScreen() {
  return (
    <StyledView className="flex-1 bg-background-dark">
        <StyledScrollView className="pt-6" contentContainerStyle={{ paddingBottom: 100 }}>
            <StyledView className="px-5">
                <StyledView className="flex-row items-center justify-between pb-2 pt-6">
                    <StyledView>
                        <StyledText className="text-white text-2xl font-bold leading-none tracking-widest">INVENTORY</StyledText>
                        <StyledView className="h-[2px] w-full bg-gradient-to-r from-primary to-transparent mt-1 shadow-neon-soft" />
                    </StyledView>
                    <StyledView className="flex-row items-center gap-2 pl-4 pr-3 py-1.5 rounded-sm bg-black/40 border border-system-gold/20">
                        <StyledText className="text-system-gold text-lg font-bold tracking-wide">15,400 G</StyledText>
                    </StyledView>
                </StyledView>
                <StyledView className="h-4" />
                <JobPanel />
                <StyledView className="h-6" />
                <StyledView className="flex-row items-end justify-between mb-3 px-1">
                    <StyledView className="flex-row items-center gap-2">
                        <StyledView className="w-1.5 h-4 bg-primary shadow-neon rounded-sm" />
                        <StyledText className="text-white text-sm font-bold tracking-[0.15em] leading-none">STORAGE</StyledText>
                    </StyledView>
                    <StyledText className="text-primary/60 text-xs font-mono">CAPACITY: 4/20</StyledText>
                </StyledView>
                <StyledView className="grid grid-cols-4 gap-3">
                    <InventorySlot item={{ image: require('@/assets/images/potion.png'), quantity: 5 }} />
                    <InventorySlot item={{ image: require('@/assets/images/key.png'), quantity: 1 }} />
                    <InventorySlot item={{ image: require('@/assets/images/dagger.png') }} newItem />
                    <InventorySlot item={{ image: require('@/assets/images/crystal.png'), quantity: 12 }} />
                    {Array.from({ length: 16 }).map((_, i) => <InventorySlot key={i} empty />)}
                </StyledView>
            </StyledView>
        </StyledScrollView>
    </StyledView>
  );
}
