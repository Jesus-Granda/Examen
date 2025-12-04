import axios from 'axios';
import { Pokemon } from '../components/PokemonCard';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const getPokemonList = async (limit = 20, offset = 0): Promise<Pokemon[]> => {
  const response = await axios.get(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  const pokemonDetails: Pokemon[] = await Promise.all(
    response.data.results.map(async (pokemon: { url: string }) => {
      const details = await axios.get(pokemon.url);
      return {
        id: details.data.id,
        name: details.data.name,
        sprite: details.data.sprites.front_default,
        types: details.data.types.map((t: any) => t.type.name),
        height: details.data.height,
        weight: details.data.weight,
      };
    })
  );
  return pokemonDetails;
};

export const getPokemonDetail = async (id: number): Promise<Pokemon> => {
  const response = await axios.get(`${BASE_URL}/pokemon/${id}`);
  return {
    id: response.data.id,
    name: response.data.name,
    sprite: response.data.sprites.front_default,
    types: response.data.types.map((t: any) => t.type.name),
    height: response.data.height,
    weight: response.data.weight,
    abilities: response.data.abilities.map((a: any) => a.ability.name),
    stats: response.data.stats.map((s: any) => ({ name: s.stat.name, value: s.base_stat })),
  };
};

export const searchPokemon = async (name: string): Promise<Pokemon | null> => {
  try {
    const response = await axios.get(`${BASE_URL}/pokemon/${name.toLowerCase()}`);
    return {
      id: response.data.id,
      name: response.data.name,
      sprite: response.data.sprites.front_default,
      types: response.data.types.map((t: any) => t.type.name),
      height: response.data.height,
      weight: response.data.weight,
    };
  } catch {
    return null;
  }
};

