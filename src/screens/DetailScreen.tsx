import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Pokemon } from '../components/PokemonCard';

type Props = { route: { params: { pokemon: Pokemon } } };

const DetailScreen = ({ route }: Props) => {
  const { pokemon } = route.params;

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      grass: '#10B981',
      fire: '#EF4444',
      water: '#3B82F6',
      electric: '#FBBF24',
      normal: '#6B7280',
      poison: '#8B5CF6',
    };
    return colors[type] || '#6B7280';
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        {pokemon.sprite ? (
          <Image source={{ uri: pokemon.sprite }} style={styles.image} resizeMode="contain" />
        ) : (
          <View style={styles.noImageBox}>
            <Text style={styles.noImageText}>Sin imagen</Text>
          </View>
        )}

        <Text style={styles.name}>{pokemon.name}</Text>
        <Text style={styles.id}>#{String(pokemon.id).padStart(3, '0')}</Text>

        <View style={styles.typesContainer}>
          {pokemon.types.map((type, index) => (
            <View key={index} style={[styles.typeBadge, { backgroundColor: getTypeColor(type) }]}>
              <Text style={styles.typeText}>{type}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Altura</Text>
          <Text style={styles.statValue}>{pokemon.height / 10}m</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Peso</Text>
          <Text style={styles.statValue}>{pokemon.weight / 10}kg</Text>
        </View>
      </View>

      {pokemon.abilities && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Habilidades</Text>
          <View style={styles.abilitiesContainer}>
            {pokemon.abilities.map((ability, index) => (
              <View key={index} style={styles.abilityBadge}>
                <Text style={styles.abilityText}>{ability}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {pokemon.stats && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Estadísticas Base</Text>
          {pokemon.stats.map((stat, index) => (
            <View key={index} style={styles.statRow}>
              <Text style={styles.statName}>{stat.name}</Text>
              <View style={styles.statBar}>
                <View style={[styles.statBarFill, { width: `${(stat.value / 255) * 100}%` }]} />
              </View>
              <Text style={styles.statValueSmall}>{stat.value}</Text>
            </View>
          ))}
        </View>
      )}

      {pokemon.isCustom && (
        <View style={styles.customBanner}>
          <Text style={styles.customBannerText}>Este Pokémon fue capturado por ti</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  header: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    padding: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  image: { width: 200, height: 200 },
  noImageBox: {
    width: 200,
    height: 200,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  noImageText: { color: '#6B7280', fontSize: 14, fontWeight: '600' },
  name: { fontSize: 32, fontWeight: 'bold', textTransform: 'capitalize', marginTop: 16, color: '#1F2937' },
  id: { fontSize: 18, color: '#6B7280', fontWeight: '600', marginTop: 8 },
  typesContainer: { flexDirection: 'row', marginTop: 16 },
  typeBadge: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, marginHorizontal: 4 },
  typeText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600', textTransform: 'capitalize' },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', padding: 16 },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  statLabel: { fontSize: 14, color: '#6B7280', marginBottom: 4 },
  statValue: { fontSize: 24, fontWeight: 'bold', color: '#1F2937' },
  section: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1F2937', marginBottom: 16 },
  abilitiesContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  abilityBadge: { backgroundColor: '#E5E7EB', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 16, marginRight: 8, marginBottom: 8 },
  abilityText: { color: '#1F2937', fontWeight: '600', textTransform: 'capitalize' },
  statRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  statName: { width: 100, fontSize: 14, textTransform: 'capitalize', color: '#6B7280' },
  statBar: { flex: 1, height: 8, backgroundColor: '#E5E7EB', borderRadius: 4, marginHorizontal: 12, overflow: 'hidden' },
  statBarFill: { height: '100%', backgroundColor: '#3B82F6', borderRadius: 4 },
  statValueSmall: { width: 40, textAlign: 'right', fontSize: 14, fontWeight: '600', color: '#1F2937' },
  customBanner: { backgroundColor: '#8B5CF6', margin: 16, padding: 16, borderRadius: 16, alignItems: 'center' },
  customBannerText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});

export default DetailScreen;

