import React, { useState } from "react";

function App() {
  const [dictionary] = useState([
    { word: "React", meaning: "A JavaScript library for building user interfaces." },
    { word: "Component", meaning: "A reusable building block in React." },
    { word: "State", meaning: "An object that stores data for a component." }
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  const [definition, setDefinition] = useState("");
  const handleSearch = () => {
    const foundWord = dictionary.find(
      (entry) => entry.word.toLowerCase() === searchTerm.toLowerCase()
    );

    if (foundWord) {
      setDefinition(foundWord.meaning);
    } else {
      setDefinition("Word not found in the dictionary.");
    }
  };

  return (
    <div style={{ marginTop: "50px", marginLeft: "20px"}}>
      <h1>Dictionary App</h1>
      <input
        type="text"
        placeholder="Search for a word"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      <div style={{ marginTop: "20px" }}>
        <h3>Definition:</h3>
        {definition && definition !== "Word not found in the dictionary." ? (
          <>
            <p>{definition}</p>
          </>
        ) : (
          definition && <p>{definition}</p>
        )}
      </div>
    </div>
  );
}

export default App;
