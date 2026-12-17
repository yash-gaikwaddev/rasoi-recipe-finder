// RecipeCard.js - the recipe card used in lists. Pass compact={true} for the small
// version used in horizontal rows on the Home screen.
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import RecipeImage from './RecipeImage';
import { colors, radius, shadow, spacing } from '../styles/theme';
import { formatTime } from '../utils/helpers';

export default function RecipeCard({ recipe, onPress, compact = false, rightAction }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, compact && styles.compactCard, pressed && styles.pressed]}
    >
      <RecipeImage recipe={recipe} style={compact ? styles.compactImage : styles.image} emojiSize={compact ? 40 : 52} />
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>{recipe.name}</Text>
          {/* green dot = vegetarian, red dot = non-vegetarian */}
          <View style={[styles.dot, { backgroundColor: recipe.isVeg ? colors.success : colors.error }]} />
        </View>
        <Text style={styles.meta}>⏱ {formatTime(recipe.prepTime)} prep  •  {recipe.difficulty}</Text>
        <Text style={styles.category}>{recipe.category}</Text>
        {rightAction}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card, borderRadius: radius.lg, overflow: 'hidden',
    marginBottom: spacing.md, ...shadow,
  },
  compactCard: { width: 190, marginRight: spacing.md, marginBottom: spacing.sm },
  pressed: { opacity: 0.85 },
  image: { height: 150 },
  compactImage: { height: 110 },
  body: { padding: spacing.md },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { flex: 1, fontSize: 17, fontWeight: '700', color: colors.text, marginRight: spacing.sm },
  dot: { width: 10, height: 10, borderRadius: 5 },
  meta: { fontSize: 13, color: colors.mutedText, marginTop: spacing.xs },
  category: { fontSize: 12, fontWeight: '700', color: colors.primary, marginTop: spacing.xs },
});
