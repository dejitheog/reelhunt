import axios from 'axios';

const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const IMG_BASE = 'https://image.tmdb.org/t/p/w500';
export const IMG_ORIGINAL = 'https://image.tmdb.org/t/p/original';
export const IMG_W300 = 'https://image.tmdb.org/t/p/w300';

const api = axios.create({
  baseURL: BASE_URL,
  params: { api_key: API_KEY },
});

export const getTrending = async (mediaType = 'all', timeWindow = 'day') => {
  const { data } = await api.get(`/trending/${mediaType}/${timeWindow}`);
  return data;
};

export const getPopularMovies = async (page = 1) => {
  const { data } = await api.get('/movie/popular', { params: { page } });
  return data;
};

export const getPopularTVShows = async (page = 1) => {
  const { data } = await api.get('/tv/popular', { params: { page } });
  return data;
};

export const getTopRated = async (mediaType = 'movie', page = 1) => {
  const { data } = await api.get(`/${mediaType}/top_rated`, { params: { page } });
  return data;
};

export const searchMulti = async (query, page = 1) => {
  const { data } = await api.get('/search/multi', { params: { query, page } });
  return data;
};

export const getMovieDetails = async (id) => {
  const { data } = await api.get(`/movie/${id}`);
  return data;
};

export const getTVDetails = async (id) => {
  const { data } = await api.get(`/tv/${id}`);
  return data;
};

export const getMovieCredits = async (id, mediaType = 'movie') => {
  const { data } = await api.get(`/${mediaType}/${id}/credits`);
  return data;
};

export const getSimilar = async (mediaType = 'movie', id, page = 1) => {
  const { data } = await api.get(`/${mediaType}/${id}/similar`, { params: { page } });
  return data;
};

export const getMoviesByGenre = async (genreId, page = 1, mediaType = 'movie') => {
  const { data } = await api.get(`/discover/${mediaType}`, {
    params: { with_genres: genreId, page, sort_by: 'popularity.desc' },
  });
  return data;
};

export const getGenres = async (mediaType = 'movie') => {
  const { data } = await api.get(`/genre/${mediaType}/list`);
  return data;
};

export const getMovieVideos = async (id, mediaType = 'movie') => {
  const { data } = await api.get(`/${mediaType}/${id}/videos`);
  return data;
};

export const discoverWithSort = async (mediaType = 'movie', sortBy = 'popularity.desc', genreId = null, page = 1) => {
  const params = { sort_by: sortBy, page };
  if (genreId) params.with_genres = genreId;
  const { data } = await api.get(`/discover/${mediaType}`, { params });
  return data;
};
