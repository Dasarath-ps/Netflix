import { API_KEY } from "./constants/constant"

export const ORIGINAL = `movie/popular?api_key=${API_KEY}`;
export const ACTION = `discover/movie?api_key=${API_KEY}&with_genres=28`;
export const UPCOMING = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`;