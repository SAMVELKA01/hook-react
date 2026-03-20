function Filter({ setSearchTitle, setSearchRating }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Rechercher par titre"
        onChange={(e) => setSearchTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Note minimale"
        onChange={(e) => setSearchRating(e.target.value)}
      />
    </div>
  );
}

export default Filter;