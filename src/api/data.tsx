export type Film = {
  id: string;
  title: string;
  original_title: string;
  description: string;
  director: string;
  producer: string;
  release_date: string;
  running_time: string;
  rt_score: string;
  image?: string;
  movie_banner?: string;
};

export type Song = {
  id: string;
  title: string;
  artist: string;
  album: string;
  release_date: string;
  duration: string;
  genre: string;
  image?: string;
  description?: string;
};

export async function getFilms(): Promise<Film[]> {
  const res = await fetch(`https://ghibliapi.vercel.app/films`);
  if (!res.ok) throw new Error('Failed to fetch films');
  return res.json();
}

export async function getFilmById(id: string): Promise<Film> {
  const res = await fetch(`https://ghibliapi.vercel.app/films/${id}`);
  if (!res.ok) throw new Error('Failed to fetch film');
  return res.json();
}

// Using iTunes API for songs
export async function getSongs(): Promise<Song[]> {
  const res = await fetch(
    `https://itunes.apple.com/search?term=studio+ghibli&media=music&entity=song&limit=50`,
  );
  if (!res.ok) throw new Error('Failed to fetch songs');
  const data = await res.json();

  return data.results.map((item: any) => ({
    id: item.trackId.toString(),
    title: item.trackName,
    artist: item.artistName,
    album: item.collectionName,
    release_date: new Date(item.releaseDate).getFullYear().toString(),
    duration:
      Math.floor(item.trackTimeMillis / 1000 / 60) +
      ':' +
      String(Math.floor((item.trackTimeMillis / 1000) % 60)).padStart(2, '0'),
    genre: item.primaryGenreName,
    image: item.artworkUrl100?.replace('100x100', '600x600'),
    description: `${item.trackName} by ${item.artistName} from the album ${item.collectionName}`,
  }));
}

export async function getSongById(id: string): Promise<Song> {
  const res = await fetch(`https://itunes.apple.com/lookup?id=${id}`);
  if (!res.ok) throw new Error('Failed to fetch song');
  const data = await res.json();

  if (!data.results || data.results.length === 0) {
    throw new Error('Song not found');
  }

  const item = data.results[0];
  return {
    id: item.trackId.toString(),
    title: item.trackName,
    artist: item.artistName,
    album: item.collectionName,
    release_date: new Date(item.releaseDate).getFullYear().toString(),
    duration:
      Math.floor(item.trackTimeMillis / 1000 / 60) +
      ':' +
      String(Math.floor((item.trackTimeMillis / 1000) % 60)).padStart(2, '0'),
    genre: item.primaryGenreName,
    image: item.artworkUrl100?.replace('100x100', '600x600'),
    description: `${item.trackName} by ${item.artistName} from the album ${item.collectionName}`,
  };
}
