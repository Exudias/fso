import CountryResults from './components/CountryResults';
import countriesService from './services/countries';
import { useEffect, useState } from "react";

const App = () => {
  const [allCountries, setAllCountries] = useState(null);
  const [searchString, setSearchString] = useState('');
  const [showing, setShowing] = useState('');

  useEffect(() => {
    countriesService
      .getAll()
      .then(responseCountries => {
        setAllCountries(responseCountries);
      });
  }, []);

  if (allCountries === null) return null;

  const handleSearchStringChange = (event) => {
    setSearchString(event.target.value);
    setShowing('');
  };

  const isSearching = searchString !== '';
  const countriesToShow = isSearching ? allCountries.filter(country => country.name.common.toLowerCase().includes(searchString.toLowerCase())) : allCountries;

  return (
    <>
      <div><label>find countries <input value={searchString} onChange={handleSearchStringChange} /></label></div>
      <CountryResults countries={countriesToShow} isSearching={isSearching} showing={showing} setShowing={setShowing} />
    </>
  );
};

export default App;