function MovieFilters({
  searchTitle, setSearchTitle,
  filterGenre, setFilterGenre,
  sortBy, setSortBy,
  genres,
}) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Rechercher par titre..."
        value={searchTitle}
        onChange={e => setSearchTitle(e.target.value)}
        className="filter-input"
      />

      <select
        value={filterGenre}
        onChange={e => setFilterGenre(e.target.value)}
        className="filter-select"
      >
        <option value="">Tous les genres</option>
        {genres.map(g => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>

      <select
        value={sortBy}
        onChange={e => setSortBy(e.target.value)}
        className="filter-select"
      >
        <option value="">Trier par...</option>
        <option value="rating">Note (desc)</option>
        <option value="year">Année (desc)</option>
        <option value="title">Titre (A-Z)</option>
      </select>
    </div>
  );
}

export default MovieFilters;
