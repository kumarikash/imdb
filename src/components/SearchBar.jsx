function SearchBar({ searchInput, setSearchInput, handleSearch }) {

  return (

    <form
      className="search-bar"
      onSubmit={(e) => {
        e.preventDefault();
        handleSearch();
      }}
    >

      <input
        type="text"
        placeholder="Search movie name..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
      />

      <button type="submit">
        Search
      </button>

    </form>

  );

}
export default SearchBar;