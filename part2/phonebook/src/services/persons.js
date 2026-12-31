import axios from 'axios';

const getAll = () => 
  axios
    .get("http://localhost:3001/persons")
    .then(response => response.data);

const create = (newPerson) =>
  axios
    .post("http://localhost:3001/persons", newPerson)
    .then(response => response.data);

const update = (id, updatePerson) =>
  axios
    .put(`http://localhost:3001/persons/${id}`, updatePerson)
    .then(response => response.data);

const deletePerson = (id) =>
  axios
    .delete(`http://localhost:3001/persons/${id}`)
    .then(response => response.data);


export default { getAll, create, update, deletePerson };