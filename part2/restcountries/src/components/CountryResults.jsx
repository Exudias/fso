import CountryInfo from "./CountryInfo";

const CountryResults = ({ countries, isSearching, showing, setShowing }) => {
  if (!isSearching || countries.length === 0) return null;

  if (countries.length > 10) {
    return (<p>Too many matches, specify another filter</p>);
  }

  if (countries.length === 1) {
    return (<CountryInfo country={countries[0]} />);
  }

  const showingCountry = showing === null ? null : countries.filter(c => c.name.common === showing)[0];

  return (
    <div>
      {countries.map(country => <p key={country.name.common}>{country.name.common} <button onClick={() => setShowing(country.name.common)}>show</button></p>)}
      {showingCountry && <CountryInfo country={showingCountry} />}
    </div>
  );
};

export default CountryResults;