import axios from 'axios';
//영화 API용 (TMDB API)
const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3/movie/',
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
  }
});


//Flask API
const chatApi = axios.create({
  baseURL: 'https://my-backend-6092.onrender.com',
  //baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json'
  }
})
export { chatApi };
export default api;