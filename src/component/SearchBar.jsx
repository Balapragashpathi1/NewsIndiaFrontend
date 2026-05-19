import React, { useState } from "react";
export default function SearchBar({ sendData, setKeyword, keyWord }) {
  const [value, setValue] = useState("");

  function handleChange(event) {
    setValue(event.target.value);
  }

  function handleKey(event) {
    if (event.key === "Enter") {
      sendData(value);
      setValue("");
    }
  }

  return (
    <div className="search-bar-container">
      <input
        type="text"
        onKeyDown={handleKey}
        placeholder="Search news..."
        onChange={handleChange}
        className="search-input"
        value={value}
      />

      {keyWord && (
        <button className="clear-search-button" onClick={() => setKeyword("")}>
          x
        </button>
      )}
    </div>
  );
}
