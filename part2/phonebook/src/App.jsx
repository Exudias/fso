import personsService from "./services/persons";
import { useState, useEffect } from 'react';
import Notification from "./components/Notification";
import Filter from './components/Filter';
import PersonForm from './components/PersonForm';
import Persons from './components/Persons';

const App = () => {
  useEffect(() => {
    personsService
      .getAll()
      .then(fetchedPersons => {
        setPersons(fetchedPersons);
      });
  }, []);

  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState('');
  const [newTelephone, setNewTelephone] = useState('');
  const [searchString, setSearchString] = useState('');
  const [notification, setNotification] = useState(null);
  const [notificationIsError, setNotificationIsError] = useState(false);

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
      number: newTelephone
    };
    
    const matchingPerson = persons.find(person => person.name === newPerson.name);
    if (matchingPerson) {
      if (matchingPerson.number === newPerson.number) {
        alert(`${newPerson.name} is already added to phonebook`);
        return;
      }
      
      if (confirm(`${newPerson.name} is already added to phonebook, replace the old number with a new one?`)) {
        personsService
          .update(matchingPerson.id, newPerson)
          .then(updatedPerson => {
            setNewName('');
            setNewTelephone('');
            setPersons(persons.map(person => person.id !== matchingPerson.id ? person : updatedPerson));
            setNotificationIsError(false);
            setNotification(`Updated ${updatedPerson.name}`);
            setTimeout(() => setNotification(null), 5000);
          })
          .catch(_ => {
            setNewName('');
            setNewTelephone('');
            setPersons(persons.filter(person => person.id !== matchingPerson.id));
            setNotificationIsError(true);
            setNotification(`Information of ${matchingPerson.name} has already been removed from server`);
            setTimeout(() => setNotification(null), 5000);
          });
      }

      return;
    }
    
    personsService
      .create(newPerson)
      .then(createdPerson => {
        setNewName('');
        setNewTelephone('');
        setPersons(persons.concat(createdPerson));
        setNotificationIsError(false);
        setNotification(`Added ${createdPerson.name}`);
        setTimeout(() => setNotification(null), 5000);
      });
  }

  const deletePersonFactory = (id) => {
    return () => {
      const matchedPerson = persons.find(p => p.id === id);

      if (confirm(`Delete ${matchedPerson.name}?`)) {
        personsService
          .deletePerson(id)
          .then(deletedPerson => {
            setPersons(persons.filter(person => person.id !== deletedPerson.id))
            setNotificationIsError(false);
            setNotification(`Deleted ${deletedPerson.name}`);
            setTimeout(() => setNotification(null), 5000);
          })
          .catch(_ => {
            setPersons(persons.filter(person => person.id !== matchedPerson.id))
            setNotificationIsError(true);
            setNotification(`Information of ${matchedPerson.name} has already been removed from server`);
            setTimeout(() => setNotification(null), 5000);
          });
      }
    };
  }

  const personsToShow = searchString === '' ? persons : persons.filter(person => person.name.toLowerCase().includes(searchString.toLowerCase()));

  return (
    <>
      <Notification text={notification} isError={notificationIsError} />
      <div>
        <h2>Phonebook</h2>
        <Filter searchString={searchString} handleSearchChange={handleSearchChange} />
        <h3>add a new</h3>
        <PersonForm handleFormSubmit={handleFormSubmit} newName={newName} handleNameChange={handleNameChange} newTelephone={newTelephone} handleTelephoneChange={handleTelephoneChange} />
        <h3>Numbers</h3>
        <Persons personsToShow={personsToShow} deletePersonFactory={deletePersonFactory} />
      </div>
    </>
  );
};

export default App;