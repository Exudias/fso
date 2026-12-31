import countriesService from '../services/countries';
import { useEffect, useState } from "react";

const CountryInfo = ({ country }) => {
  const [weatherData, setWeatherData] = useState(null);

  useEffect(() => {
    countriesService
      .getWeatherData(country.capital[0])
      .then(fetchedData => setWeatherData(fetchedData))
      .catch(error => console.error(error));
  }, []);

  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>Capital: {country.capital[0]}</p>
      <p>Area: {country.area}</p>
      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages).map(lang => <li key={lang}>{lang}</li>)}
      </ul>
      <img src={country.flags.png} alt={country.flags.alt} />
      {weatherData !== null ? (
        <>
          <h2>Weather in {country.capital[0]}</h2>
          <p>Temperature {weatherData.main.temp} Celsius</p>
          <img src={`https://openweathermap.org/payload/api/media/file/${weatherData.weather[0].icon}.png`} alt={weatherData.weather[0].main} />
          <p>Wind {weatherData.wind.speed} m/s</p>
        </>
      )
      : null}
    </div>
  );
}

export default CountryInfo;