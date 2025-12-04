import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export type Pokemon = {
  id: number;
  name: string;
  sprite?: string | null;
  types: string[];
  height: number;
  weight: number;
  isCustom?: boolean;
  abilities?: string[];
  stats?: { name: string; value: number }[];
};

type Props = {
  pokemon: Pokemon;
  onPress?: () => void;
};

export default function PokemonCard({ pokemon, onPress }: Props) {
  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      grass: '#10B981',
      fire: '#EF4444',
      water: '#3B82F6',
      electric: '#FBBF24',
      normal: '#6B7280',
      poison: '#8B5CF6',
      ground: '#D97706',
      fairy: '#EC4899',
      fighting: '#DC2626',
      psychic: '#DB2777',
      rock: '#78716C',
      ghost: '#6366F1',
      ice: '#06B6D4',
      dragon: '#7C3AED',
    };
    return colors[type] || '#6B7280';
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        {pokemon.sprite ? (
          <Image source={{ uri: pokemon.sprite }} style={styles.image} resizeMode="contain" />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>Sin imagen</Text>
          </View>
        )}
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.id}>#{String(pokemon.id).padStart(3, '0')}</Text>
        <Text style={styles.name}>{pokemon.name}</Text>

        <View style={styles.typesContainer}>
          {pokemon.types.map((type, index) => (
            <View key={index} style={[styles.typeBadge, { backgroundColor: getTypeColor(type) }]}>
              <Text style={styles.typeText}>{type}</Text>
            </View>
          ))}
        </View>

        {pokemon.isCustom && <Text style={styles.customBadge}>Capturado</Text>}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    margin: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    width: 180,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  image: {
    width: 120,
    height: 120,
  },
  placeholderImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: '#6B7280',
    fontSize: 12,
    fontWeight: '600',
  },
  infoContainer: {
    alignItems: 'center',
  },
  id: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    marginVertical: 8,
    color: '#1F2937',
  },
  typesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 8,
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginHorizontal: 4,
    marginVertical: 2,
  },
  typeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  customBadge: {
    marginTop: 8,
    fontSize: 12,
    color: '#8B5CF6',
    fontWeight: '600',
  },
});

