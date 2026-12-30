const PersonForm = ({ handleFormSubmit, newName, handleNameChange, newTelephone, handleTelephoneChange }) => 
(
  <form onSubmit={handleFormSubmit}>
    <div>name: <input value={newName} onChange={handleNameChange} /></div>
    <div>number: <input value={newTelephone} onChange={handleTelephoneChange} /></div>
    <div><button type="submit">add</button></div>
  </form>
);

export default PersonForm;