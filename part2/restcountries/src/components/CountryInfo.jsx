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
      <h2>Weather in {country.capital[0]}</h2>
      <p>Temperature [TEMP HERE]</p>
      <img src={`https://openweathermap.org/payload/api/media/file/10d%402x.png`} />
      <p>Wind [WIND HERE]</p>
    </div>
  );
}

export default CountryInfo;