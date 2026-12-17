// RecipeImage.js - shows the recipe photo. If the recipe has no photo (or the link
// fails), it shows a coloured tile with the recipe's emoji, so nothing looks broken.
import React, { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors } from '../styles/theme';

// Each category gets its own soft background colour for the tile.
const tileColors = {
  Breakfast: '#FFE8C2',
  Lunch: '#FFD9C7',
  Dinner: '#F8D7DA',
  Snacks: '#E2F0CB',
  Desserts: '#FBDDEB',
};

export default function RecipeImage({ recipe, style, emojiSize = 48 }) {
  const [failed, setFailed] = useState(false);

  if (recipe.image && !failed) {
    return (
      <Image source={{ uri: recipe.image }} style={[styles.image, style]} onError={() => setFailed(true)} />
    );
  }
  return (
    <View style={[styles.tile, { backgroundColor: tileColors[recipe.category] || colors.primaryLight }, style]}>
      <Text style={{ fontSize: emojiSize }}>{recipe.emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 140, resizeMode: 'cover' },
  tile: { width: '100%', height: 140, alignItems: 'center', justifyContent: 'center' },
});
