import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { styled } from 'nativewind';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const StyledPressable = styled(Pressable);
const StyledView = styled(View);

export const Checkbox = () => {
  const [checked, setChecked] = useState(false);

  return (
    <StyledPressable
      onPress={() => setChecked(!checked)}
      className="w-5 h-5 border-2 border-primary/50 rounded-sm bg-black/40 items-center justify-center peer-checked:bg-primary peer-checked:shadow-neon transition-all"
    >
      {checked && (
        <StyledView className="w-full h-full bg-primary items-center justify-center">
            <MaterialCommunityIcons name="check" size={12} color="black" />
        </StyledView>
      )}
    </StyledPressable>
  );
};
