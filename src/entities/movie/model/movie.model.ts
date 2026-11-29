export interface Movie {
  id: number;
  title: string;
  originalTitle: string;
  year: number;
  genre: string[];
  country: string;
  duration: string;
  rating: number;
  type: 'Фильм' | 'Сериал';
  description: string;
  poster: string;
  backdrop: string;
  quality: string;
  seasons?: number;
}
