import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import type { Song } from '../api/data';

type Props = {
  song: Song;
  onPress: () => void;
};

export default function SongCard({ song, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {song.image ? (
        <Image source={{ uri: song.image }} style={styles.artwork} />
      ) : (
        <View style={[styles.artwork, styles.artworkFallback]}>
          <Text style={styles.artworkFallbackText}>♪</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text numberOfLines={1} style={styles.title}>
          {song.title}
        </Text>
        <Text numberOfLines={1} style={styles.artist}>
          {song.artist}
        </Text>
        <Text style={styles.meta}>
          {song.album} • {song.duration}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    backgroundColor: '#111827',
    borderRadius: 12,
    marginHorizontal: 12,
    marginVertical: 6,
  },
  artwork: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#1f2937',
  },
  artworkFallback: { justifyContent: 'center', alignItems: 'center' },
  artworkFallbackText: { color: '#9CA3AF', fontSize: 32 },
  info: { flex: 1, justifyContent: 'center' },
  title: { color: 'white', fontSize: 16, fontWeight: '600' },
  artist: { color: '#D1D5DB', fontSize: 14, marginTop: 2 },
  meta: { color: '#9CA3AF', marginTop: 4, fontSize: 12 },
});
