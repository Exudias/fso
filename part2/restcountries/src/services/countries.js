import axios from 'axios';

const weather_api_key = import.meta.env.VITE_SOME_KEY

const getAll = () => 
  axios
    .get('https://studies.cs.helsinki.fi/restcountries/api/all')
    .then(response => response.data);

const getWeatherData = (capital) =>
  axios
    .get(`https://api.openweathermap.org/data/2.5/weather?q=${capital}&units=metric&appid=${weather_api_key}`)
    .then(response => response.data);

export default { getAll, getWeatherData };