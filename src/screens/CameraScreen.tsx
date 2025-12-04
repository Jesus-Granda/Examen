import { Camera, CameraView } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Linking,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import CustomButton from '../components/CustomButton';

export default function CameraScreen() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [pokemonName, setPokemonName] = useState('');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const cameraRef = useRef<CameraView | null>(null);

  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    if (Platform.OS === 'web') {
      await ImagePicker.requestMediaLibraryPermissionsAsync();
      setHasPermission(true);
      return;
    }
    const { status: cameraStatus } = await Camera.requestCameraPermissionsAsync();
    await ImagePicker.requestMediaLibraryPermissionsAsync();
    setHasPermission(cameraStatus === 'granted');
    if (cameraStatus !== 'granted') {
      Alert.alert('Permiso requerido', 'Se necesita acceso a la cámara', [{ text: 'OK' }]);
    }
  };

  const takePicture = async () => {
    if (!hasPermission) {
      Alert.alert('Permisos', 'La cámara no tiene permisos');
      return;
    }
    if (!cameraReady || !cameraRef.current) {
      Alert.alert('Cámara', 'La cámara aún no está lista');
      return;
    }
    try {
      const photo = await cameraRef.current?.takePictureAsync({ quality: 0.7, skipProcessing: true });
      if (photo?.uri) {
        setCapturedImage(photo.uri);
        Alert.alert('Foto capturada', 'Ahora asigna un nombre a tu Pokémon');
      } else {
        Alert.alert('Error', 'No se obtuvo la imagen');
      }
    } catch (e: any) {
      Alert.alert('Error', e?.message ?? 'No se pudo capturar la foto');
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled) {
      setCapturedImage(result.assets[0].uri);
      Alert.alert('Imagen seleccionada', 'Ahora asigna un nombre a tu Pokémon');
    }
  };

  const handleAddPokemon = () => {
    if (!pokemonName.trim()) {
      Alert.alert('Error', 'Por favor ingresa un nombre para el Pokémon');
      return;
    }
    const newPokemon = {
      id: Date.now(),
      name: pokemonName.toLowerCase().trim(),
      sprite: capturedImage,
      types: ['custom'],
      height: Math.floor(Math.random() * 20) + 5,
      weight: Math.floor(Math.random() * 200) + 50,
      isCustom: true,
      abilities: ['custom-ability'],
    };
    const param = encodeURIComponent(JSON.stringify(newPokemon));
    Alert.alert('Pokémon capturado', `${pokemonName} ha sido añadido a tu Pokédex`, [
      {
        text: 'OK',
        onPress: () => router.replace(`/(tabs)/index?newPokemon=${param}`),
      },
    ]);
  };

  if (hasPermission === null) {
    return (
      <View style={styles.centerContainer}>
        <Text>Solicitando permisos...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>No se tiene acceso a la cámara</Text>
        <Text style={styles.infoText}>Por favor habilita los permisos en la configuración</Text>
        <CustomButton
          title="Ir a ajustes"
          onPress={() => {
            if (Platform.OS === 'ios') Linking.openURL('app-settings:');
            else Linking.openSettings();
          }}
          style={styles.settingsButton}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {!capturedImage ? (
        <>
          {Platform.OS !== 'web' ? (
            <CameraView
              ref={(ref) => (cameraRef.current = ref)}
              style={styles.camera}
              facing="back"
              onCameraReady={() => setCameraReady(true)}
              onMountError={(e) => Alert.alert('Error de cámara', String(e?.message ?? e))}
            >
              <View style={styles.cameraOverlay}>
                <View style={styles.targetFrame} />
              </View>
            </CameraView>
          ) : (
            <View style={[styles.camera, styles.webPlaceholder]}>
              <View style={styles.targetFrame} />
            </View>
          )}

          <View style={styles.controls}>
            <TouchableOpacity style={styles.galleryButton} onPress={pickImage}>
              <Text style={styles.buttonText}>Galería</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.captureButton}
              onPress={Platform.OS === 'web' ? pickImage : takePicture}
              disabled={Platform.OS !== 'web' && !cameraReady}
            >
              <View style={styles.captureButtonInner} />
            </TouchableOpacity>

            <View style={styles.placeholder} />
          </View>
        </>
      ) : (
        <View style={styles.formContainer}>
          <Text style={styles.title}>Pokémon Capturado</Text>
          <View style={styles.previewContainer}>
            <Text style={styles.previewText}>Imagen capturada exitosamente</Text>
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nombre del Pokémon</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: Mikachu"
              value={pokemonName}
              onChangeText={setPokemonName}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
          <CustomButton title="Añadir a la Pokédex" onPress={handleAddPokemon} disabled={!pokemonName.trim()} style={styles.addButton} />
          <CustomButton title="Capturar otra vez" onPress={() => { setCapturedImage(null); setPokemonName(''); }} style={styles.retakeButton} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F3F4F6', padding: 20 },
  camera: { flex: 1 },
  webPlaceholder: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#111827' },
  cameraOverlay: { flex: 1, backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center' },
  targetFrame: { width: 250, height: 250, borderWidth: 3, borderColor: '#FFFFFF', borderRadius: 20, backgroundColor: 'transparent' },
  controls: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingVertical: 30, backgroundColor: '#000000' },
  galleryButton: { backgroundColor: '#3B82F6', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 25 },
  captureButton: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center' },
  captureButtonInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#EF4444' },
  placeholder: { width: 80 },
  buttonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  formContainer: { flex: 1, backgroundColor: '#FFFFFF', padding: 24 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 24, color: '#1F2937' },
  previewContainer: { backgroundColor: '#F3F4F6', padding: 32, borderRadius: 16, alignItems: 'center', marginBottom: 24 },
  previewText: { fontSize: 16, color: '#6B7280', textAlign: 'center' },
  inputContainer: { marginBottom: 24 },
  label: { fontSize: 16, fontWeight: '600', color: '#1F2937', marginBottom: 8 },
  input: { borderWidth: 2, borderColor: '#E5E7EB', borderRadius: 12, padding: 16, fontSize: 16, backgroundColor: '#FFFFFF' },
  addButton: { marginBottom: 12 },
  retakeButton: { backgroundColor: '#6B7280' },
  errorText: { fontSize: 18, fontWeight: 'bold', color: '#EF4444', marginBottom: 8, textAlign: 'center' },
  infoText: { fontSize: 14, color: '#6B7280', textAlign: 'center', marginBottom: 20 },
  settingsButton: { backgroundColor: '#3B82F6' },
});
