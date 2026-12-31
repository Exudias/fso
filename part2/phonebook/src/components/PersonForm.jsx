const PersonForm = ({ handleFormSubmit, newName, handleNameChange, newTelephone, handleTelephoneChange }) => 
(
  <form onSubmit={handleFormSubmit}>
    <div><label>name: <input value={newName} onChange={handleNameChange} /></label></div>
    <div><label>number: <input value={newTelephone} onChange={handleTelephoneChange} /></label></div>
    <div><button type="submit">add</button></div>
  </form>
);

export default PersonForm;