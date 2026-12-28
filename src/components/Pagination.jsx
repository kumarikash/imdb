
function Pagination({ page, totalPages, setPage }) {

  return (

    <div className="pagination">

      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
      >
        Previous
      </button>

      <p>Page {page}</p>

      <button
        onClick={() => setPage(page + 1)}
        disabled={page >= totalPages}
      >
        Next
      </button>

    </div>

  );

}

export default Pagination;
