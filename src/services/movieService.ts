import axios from "axios";
import type { Movie } from "../types/movie";

interface FetchMoviesApiResponse {
  results: Movie[];
  total_pages: number;
}

export interface FetchMoviesResponse {
  results: Movie[];
  totalPages: number;
}

const token = import.meta.env.VITE_TMDB_TOKEN;

export const getMovies = async (
  query: string,
  page: number = 1,
): Promise<FetchMoviesResponse> => {
  const response = await axios.get<FetchMoviesApiResponse>(
    `https://api.themoviedb.org/3/search/movie`,
    {
      params: {
        query,
        include_adult: false,
        language: "en-US",
        page,
      },
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    },
  );
  return {
    results: response.data.results,
    totalPages: response.data.total_pages,
  };
};
