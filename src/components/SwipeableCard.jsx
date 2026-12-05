import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import RecipeCard from './RecipeCard';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, { useAnimatedStyle, interpolate, Extrapolation } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

function SwipeAction({ icon, label, color, onPress, progress }) {
    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: progress.value }],
        // opacity: interpolate(
        //     progress.value,
        //     [0, 1],
        //     [0, 1],
        //     Extrapolation.CLAMP
        // ),
    }));

    return (
        <Animated.View
            style={[styles.action, { backgroundColor: color }, animatedStyle]}
        >
            <Pressable
                onPress={onPress}
            >
                <View style={styles.iconCircle}>
                    <Ionicons name={icon} size={20} color={'#fff'} />
                </View>
                <Text style={styles.actionLabel}>{label}</Text>
            </Pressable>
        </Animated.View>
    );
}

export default function SwipeableCard({ onEdit, onDelete, ...props }) {
    const renderRightActions = (progress) => (
        <View style={styles.actions}>
            <SwipeAction icon="create-outline" label="Edit" progress={progress} color={"#008800"} onPress={onEdit} />
            <SwipeAction icon="trash-outline" label="Delete" progress={progress} color={colors.coralDark} onPress={onDelete} />
        </View>
    );

    return (
        <Swipeable renderRightActions={renderRightActions} overshootRight={false}>
            <RecipeCard {...props} />
        </Swipeable>
    );
}


const styles = StyleSheet.create({
  actions: {
    width: 76,
    marginLeft: 9,
    marginBottom: 10,
    gap: 8,
    justifyContent: "center",
  },

  action: {
    flex: 1,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  actionButton: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },

  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.22)",
    justifyContent: "center",
    alignItems: "center",
  },

  actionLabel: {
    marginTop: 3,
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.2,
  },
});
