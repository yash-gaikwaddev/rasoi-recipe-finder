// HomeScreen.js - dashboard: greeting, search, motivational quote, categories,
// quick picks, popular recipes and recently added recipes.
import React, { useState } from 'react';
import { FlatList, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/RecipeCard';
import Chip from '../components/Chip';
import { categories } from '../data/categories';
import { recipes } from '../data/recipes';
import { useApp } from '../utils/AppContext';
import { getGreeting, getQuoteOfTheDay } from '../utils/helpers';
import commonStyles from '../styles/commonStyles';
import styles from '../styles/homeStyles';

export default function HomeScreen({ navigation }) {
  const { user } = useApp();
  const [query, setQuery] = useState('');

  const firstName = user.name.split(' ')[0];
  const popularRecipes = recipes.filter((recipe) => recipe.popular);
  const recentRecipes = recipes.slice(-5).reverse(); // the 5 highest ids = newest

  // Open the Search tab. We pass filters as "params"; SearchScreen reads them.
  function openSearch(filters) {
    navigation.navigate('Search', { ...filters, requestId: Date.now() });
  }

  function openRecipe(recipe) {
    navigation.navigate('RecipeDetails', { recipeId: recipe.id });
  }

  return (
    <SafeAreaView style={commonStyles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.appName}>RASOI</Text>
          <Text style={styles.greeting}>{getGreeting()}, {firstName} 👋</Text>
          <Text style={styles.subGreeting}>What would you like to cook today?</Text>
        </View>

        <SearchBar
          value={query}
          onChangeText={setQuery}
          onClear={() => setQuery('')}
          onSubmit={() => openSearch({ query })}
        />

        <View style={styles.quoteCard}>
          <Text style={styles.quoteLabel}>COOKING THOUGHT OF THE DAY</Text>
          <Text style={styles.quoteText}>“{getQuoteOfTheDay()}”</Text>
        </View>

        <Text style={styles.sectionTitle}>Categories</Text>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => (
            <Pressable
              style={styles.categoryTile}
              onPress={() => navigation.navigate('CategoryRecipes', { category: item.name })}
            >
              <Text style={styles.categoryEmoji}>{item.emoji}</Text>
              <Text style={styles.categoryName}>{item.name}</Text>
            </Pressable>
          )}
        />

        <Text style={styles.sectionTitle}>Quick access</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Chip label="⚡ Under 15 min" onPress={() => openSearch({ maxTime: 15 })} />
          <Chip label="🥦 Vegetarian" onPress={() => openSearch({ category: 'Vegetarian' })} />
          <Chip label="🍮 Desserts" onPress={() => openSearch({ category: 'Desserts' })} />
          <Chip label="🍗 Non-Veg" onPress={() => openSearch({ category: 'Non-Vegetarian' })} />
        </ScrollView>

        <Text style={styles.sectionTitle}>Popular recipes</Text>
        <FlatList
          data={popularRecipes}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.rowScroll}
          renderItem={({ item }) => <RecipeCard recipe={item} compact onPress={() => openRecipe(item)} />}
        />

        <Text style={styles.sectionTitle}>Recently added</Text>
        {recentRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} onPress={() => openRecipe(recipe)} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
