const Filter = ({ searchString, handleSearchChange }) => 
(
  <div>
    <label>filter shown with <input value={searchString} onChange={handleSearchChange} /></label>
  </div>
);

export default Filter;