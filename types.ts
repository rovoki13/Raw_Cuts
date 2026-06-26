
export interface Movie {
  title: string;
  year: string;
  director: string;
  short_synopsis: string;
}

export interface ReviewDetails {
  title: string;
  summary: string;
  pros: string[];
  cons: string[];
  verdict: string;
  similar_movies: Movie[];
}

export enum ViewState {
  HOME = 'HOME',
  SEARCHING = 'SEARCHING',
  DETAIL = 'DETAIL',
  ERROR = 'ERROR',
}
