import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { getSongById, Song } from '../api/data';
import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'SongDetail'>;

const { width: screenWidth } = Dimensions.get('window');

export default function SongDetailScreen({ route }: Props) {
  const { id } = route.params;
  const [song, setSong] = useState<Song | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setError(null);
        const data = await getSongById(id);
        setSong(data);
      } catch (e: any) {
        setError(e.message || 'Failed to load detail');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text style={styles.muted}>Loading detail…</Text>
      </View>
    );
  }

  if (error || !song) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Error: {error ?? 'Not found'}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {song.image && (
        <View style={styles.artworkContainer}>
          <Image source={{ uri: song.image }} style={styles.artwork} />
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.title}>{song.title}</Text>
        <Text style={styles.artist}>{song.artist}</Text>
        <Text style={styles.subtitle}>Album: {song.album}</Text>
        <Text style={styles.subtitle}>
          Duration: {song.duration} • Released: {song.release_date}
        </Text>
        <Text style={styles.subtitle}>Genre: {song.genre}</Text>
      </View>

      {song.description && (
        <View style={styles.section}>
          <Text style={styles.heading}>About</Text>
          <Text style={styles.body}>{song.description}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  muted: { color: '#6B7280', marginTop: 8 },
  error: { color: '#ef4444', fontWeight: '600' },
  container: { paddingBottom: 24 },
  artworkContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111827',
  },
  artwork: {
    width: screenWidth,
    height: screenWidth,
    resizeMode: 'cover',
    backgroundColor: '#1f2937',
  },
  section: { paddingHorizontal: 16, paddingTop: 16 },
  title: { fontSize: 24, fontWeight: '800' },
  artist: { fontSize: 18, fontWeight: '600', color: '#6B7280', marginTop: 4 },
  subtitle: { color: '#6B7280', marginTop: 6 },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 6 },
  body: { lineHeight: 20, color: '#111827' },
});
