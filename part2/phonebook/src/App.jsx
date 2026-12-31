import axios from 'axios';
import { useState, useEffect } from 'react';
import Filter from './components/Filter';
import PersonForm from './components/PersonForm';
import Persons from './components/Persons';

const App = () => {
  useEffect(() => {
    axios
      .get("http://localhost:3001/persons")
      .then(response => {
        setPersons(response.data);
      })
  }, []);

  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState('');
  const [newTelephone, setNewTelephone] = useState('');
  const [searchString, setSearchString] = useState('');

  const handleNameChange = event => {
    setNewName(event.target.value);
  };

  const handleTelephoneChange = event => {
    setNewTelephone(event.target.value);
  };

  const handleSearchChange = event => {
    setSearchString(event.target.value);
  };

  const handleFormSubmit = event => {
    event.preventDefault();
    
    const newPerson = {
      name: newName,
      tel: newTelephone
    };
    
    if (persons.find(person => person.name === newPerson.name)) {
      alert(`${newPerson.name} is already added to phonebook`);
      return;
    }
    
    setNewName('');
    setPersons(persons.concat(newPerson));
  }

  const personsToShow = searchString === '' ? persons : persons.filter(person => person.name.toLowerCase().includes(searchString.toLowerCase()));

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter searchString={searchString} handleSearchChange={handleSearchChange} />
      <h3>add a new</h3>
      <PersonForm handleFormSubmit={handleFormSubmit} newName={newName} handleNameChange={handleNameChange} newTelephone={newTelephone} handleTelephoneChange={handleTelephoneChange} />
      <h3>Numbers</h3>
      <Persons personsToShow={personsToShow} />
    </div>
  );
};

export default App;