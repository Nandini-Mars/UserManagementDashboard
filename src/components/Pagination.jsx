import React from "react";

export default function Pagination({ page, pageCount, setPage }) {
  return (
    <div className="pagination">
      <button onClick={() => setPage(1)} disabled={page === 1}>
        First
      </button>
      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Prev
      </button>
      <span style={{ color: "lightgray" }}>
        Page {page} of {pageCount}
      </span>
      <button onClick={() => setPage(page + 1)} disabled={page === pageCount}>
        Next
      </button>
      <button onClick={() => setPage(pageCount)} disabled={page === pageCount}>
        Last
      </button>
    </div>
  );
}
