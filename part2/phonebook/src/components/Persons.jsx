import Person from "./Person";

const Persons = ({ personsToShow, deletePersonFactory }) => (
  personsToShow.map(person => 
    <Person key={person.name} person={person} deletePerson={deletePersonFactory(person.id)} />
  )
);

export default Persons;