
import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;


// Popular Movies API
export async function getPopularMovies(page) {

  const response = await axios.get(
    `${BASE_URL}/movie/popular`,
    {
      params: {
        api_key: API_KEY,
        page: page
      }
    }
  );

  return response.data;
}


// Search Movies API
export async function searchMovies(query, page) {

  const response = await axios.get(
    `${BASE_URL}/search/movie`,
    {
      params: {
        api_key: API_KEY,
        query: query,
        page: page
      }
    }
  );

  return response.data;
}


// Top Rated Movies API
export async function getTopRatedMovies(page) {

  const response = await axios.get(
    `${BASE_URL}/movie/top_rated`,
    {
      params: {
        api_key: API_KEY,
        page: page
      }
    }
  );

  return response.data;
}


// Movie Details + Videos + Cast + Reviews + Recommendations API
export async function getMovieDetails(id) {

  const response = await axios.get(
    `${BASE_URL}/movie/${id}`,
    {
      params: {
        api_key: API_KEY,
        append_to_response: "videos,credits,reviews,recommendations,similar"
      }
    }
  );

  return response.data;
}


// Movie Cast API
export async function getMovieCredits(id) {

  const response = await axios.get(
    `${BASE_URL}/movie/${id}/credits`,
    {
      params: {
        api_key: API_KEY
      }
    }
  );

  return response.data;
}

// Popular Actors API
export async function getPopularActors(page) {

  const response = await axios.get(
    `${BASE_URL}/person/popular`,
    {
      params: {
        api_key: API_KEY,
        language: "en-US",
        page: page
      }
    }
  );

  return response.data;
}


// Search Actors API
export async function searchActors(query, page) {

  const response = await axios.get(
    `${BASE_URL}/search/person`,
    {
      params: {
        api_key: API_KEY,
        language: "en-US",
        query: query,
        page: page
      }
    }
  );

  return response.data;
}


// Single Actor Details API
export async function getActorDetails(id) {

  const response = await axios.get(
    `${BASE_URL}/person/${id}`,
    {
      params: {
        api_key: API_KEY,
        language: "en-US"
      }
    }
  );

  return response.data;
}


// Actor Movies and TV Shows API
export async function getActorCredits(id) {

  const response = await axios.get(
    `${BASE_URL}/person/${id}/combined_credits`,
    {
      params: {
        api_key: API_KEY,
        language: "en-US"
      }
    }
  );

  return response.data;
}

