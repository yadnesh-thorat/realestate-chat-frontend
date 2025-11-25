import React, { useState } from "react";

function TableDisplay({ data }) {
 
  if (!data || data.length === 0 || Array.isArray(data[0])) return null;

  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

 
  const filteredData = data.filter((row) =>
    Object.values(row)
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mt-4 table-container animate-fade">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5>📊 Detailed Analytics</h5>

        {/* Search Button */}
        <button
          className="btn btn-primary"
          onClick={() => setShowSearch((prev) => !prev)}
        >
          🔍 Search
        </button>
      </div>

      {/* Search Field (appears below) */}
      {showSearch && (
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Search by year, sales, location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && setShowSearch(false)}
        />
      )}

      {/* Responsive Table */}
      <div className="table-responsive">
        <table className="table custom-table table-hover">
          <thead>
            <tr>
              {Object.keys(data[0]).map((col, i) => (
                <th key={i}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((row, i) => (
                <tr key={i}>
                  {Object.values(row).map((val, j) => (
                    <td key={j}>{val}</td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={Object.keys(data[0]).length}
                  className="text-center text-danger"
                >
                  ❌ No matching records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TableDisplay;
