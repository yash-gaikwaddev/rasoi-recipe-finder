// SearchScreen.js - search by name/ingredient + filter by category and prep time.
import React, { useEffect, useState } from 'react';
import { FlatList, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/RecipeCard';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import { categories } from '../data/categories';
import { recipes } from '../data/recipes';
import { filterRecipes } from '../utils/searchRecipes';
import commonStyles from '../styles/commonStyles';
import styles from '../styles/searchStyles';

// The time filter choices: label shown + max minutes (null = any time)
const timeOptions = [
  { label: 'Any time', value: null },
  { label: 'Under 15 min', value: 15 },
  { label: 'Under 30 min', value: 30 },
  { label: 'Under 60 min', value: 60 },
];

export default function SearchScreen({ navigation, route }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [maxTime, setMaxTime] = useState(null);

  // When Home sends us filters (route.params), apply them.
  // requestId changes every time, so this runs even if the same filter is chosen twice.
  useEffect(() => {
    if (route.params) {
      setQuery(route.params.query || '');
      setCategory(route.params.category || 'All');
      setMaxTime(route.params.maxTime || null);
    }
  }, [route.params]);

  const results = filterRecipes(recipes, { query, category, maxTime });
  const hasFilters = query !== '' || category !== 'All' || maxTime !== null;

  function clearAll() {
    setQuery('');
    setCategory('All');
    setMaxTime(null);
  }

  return (
    <SafeAreaView style={commonStyles.screen} edges={['top']}>
      <View style={styles.header}>
        <Text style={commonStyles.title}>Search</Text>
        <View style={{ height: 12 }} />
        <SearchBar value={query} onChangeText={setQuery} onClear={() => setQuery('')} />
      </View>

      <Text style={styles.filterLabel}>CATEGORY</Text>
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          <Chip label="All" selected={category === 'All'} onPress={() => setCategory('All')} />
          {categories.map((item) => (
            <Chip key={item.name} label={item.name} selected={category === item.name} onPress={() => setCategory(item.name)} />
          ))}
        </ScrollView>
      </View>

      <Text style={styles.filterLabel}>PREPARATION TIME</Text>
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {timeOptions.map((option) => (
            <Chip key={option.label} label={option.label} selected={maxTime === option.value} onPress={() => setMaxTime(option.value)} />
          ))}
        </ScrollView>
      </View>

      <View style={styles.resultsInfo}>
        <Text style={styles.resultsText}>{results.length} recipe{results.length === 1 ? '' : 's'} found</Text>
        {hasFilters && <Text style={styles.clearAll} onPress={clearAll}>Clear all</Text>}
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <RecipeCard recipe={item} onPress={() => navigation.navigate('RecipeDetails', { recipeId: item.id })} />
        )}
        ListEmptyComponent={
          <EmptyState
            emoji="🔎"
            title="No recipes found"
            message="Try a different name or ingredient, or remove some filters."
            buttonTitle="Clear search"
            onButtonPress={clearAll}
          />
        }
      />
    </SafeAreaView>
  );
}
