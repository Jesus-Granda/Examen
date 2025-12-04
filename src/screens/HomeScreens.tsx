import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import CustomButton from '../components/CustomButton';
import PokemonCard, { Pokemon } from '../components/PokemonCard';
import { getPokemonList } from '../services/pokeapi';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = { navigation: StackNavigationProp<RootStackParamList, 'Home'> };

const HomeScreen = ({ navigation }: Props) => {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [customPokemon, setCustomPokemon] = useState<Pokemon[]>([]);

  useEffect(() => {
    loadPokemon();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      const params = navigation
        .getState()
        ?.routes?.find((r) => r.name === 'Home')?.params as { newPokemon?: Pokemon } | undefined;
      if (params?.newPokemon) {
        setCustomPokemon((prev) => [...prev, params.newPokemon!]);
        navigation.setParams({ newPokemon: undefined });
      }
    });

    return unsubscribe;
  }, [navigation]);

  const loadPokemon = async () => {
    try {
      setLoading(true);
      const data = await getPokemonList(20);
      setPokemonList([...customPokemon, ...data]);
    } catch (error) {
      console.error('Error loading Pokemon:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPokemon();
    setRefreshing(false);
  };

  const handlePokemonPress = (pokemon: Pokemon) => {
    navigation.navigate('Detail', { pokemon });
  };

  const handleCameraPress = () => {
    navigation.navigate('Camera');
  };

  const renderItem = ({ item }: { item: Pokemon }) => (
    <PokemonCard pokemon={item} onPress={() => handlePokemonPress(item)} />
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#EF4444" />
        <Text style={styles.loadingText}>Cargando Pokémon...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Total de Pokémon: {pokemonList.length}</Text>
        <CustomButton title="📸 Capturar" onPress={handleCameraPress} style={styles.cameraButton} />
      </View>

      <FlatList
        data={pokemonList}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  headerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  cameraButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  listContainer: {
    padding: 8,
  },
});

export default HomeScreen;

