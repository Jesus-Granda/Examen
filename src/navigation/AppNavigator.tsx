import { createStackNavigator } from '@react-navigation/stack';
import { Pokemon } from '../components/PokemonCard';
import CameraScreen from '../screens/CameraScreen';
import DetailScreen from '../screens/DetailScreen';
import HomeScreen from '../screens/HomeScreens';

export type RootStackParamList = {
  Home: { newPokemon?: Pokemon } | undefined;
  Detail: { pokemon: Pokemon };
  Camera: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#EF4444',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Pokédex' }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: 'Detalles del Pokémon' }}
      />
      <Stack.Screen
        name="Camera"
        component={CameraScreen}
        options={{ title: 'Capturar Pokémon' }}
      />
    </Stack.Navigator>
  );
}

