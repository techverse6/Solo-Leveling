import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { GlowText } from './StyledText';
import { styled } from 'nativewind';

interface ScreenHeaderProps {
  title: string;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  leftIcon?: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  rightIcon?: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
}

const StyledTouchableOpacity = styled(TouchableOpacity);

export const ScreenHeader = ({
  title,
  onLeftPress,
  onRightPress,
  leftIcon = 'arrow-left',
  rightIcon = 'cog',
}: ScreenHeaderProps) => {
  return (
    <View style={styles.header}>
      <StyledTouchableOpacity
        onPress={onLeftPress}
        className="h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
        <MaterialCommunityIcons name={leftIcon} size={24} color="white" />
      </StyledTouchableOpacity>
      <GlowText style={styles.title}>{title}</GlowText>
      <StyledTouchableOpacity
        onPress={onRightPress}
        className="h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
        <MaterialCommunityIcons name={rightIcon} size={24} color="white" />
      </StyledTouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    backgroundColor: 'rgba(15, 17, 21, 0.5)',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 4,
    textTransform: 'uppercase',
  },
});
