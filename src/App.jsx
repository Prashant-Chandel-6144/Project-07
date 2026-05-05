import { useState, useEffect } from 'react';
import RandomQuotes from './Components/RandomQuotes.jsx';
import './App.css';

function App() {
  const [randomQuotes, setRandomQuotes] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetch(`https://api.freeapi.app/api/v1/public/quotes?page=${page}&limit=10`)
      .then((res) => res.json())
      .then((result) => {
        setRandomQuotes(result.data);
      })
      .catch((err) => console.log(err));
  }, [page]);
  console.log(randomQuotes);

  const quotesList = randomQuotes?.data || [];

  return (
    <div className="app-shell">
      <h1 className="app-title">Dark Chai Quotes ☕</h1>
      
      <div className="quotes-grid">
        {quotesList.map((quote, index) => (
          <RandomQuotes
            key={quote.id || index}
            author={quote.author}
            content={quote.content}
          />
        ))}
      </div>

      <div className="button-container">
        <button className="next-btn" onClick={() => setPage((Math.random() * 30 )+ 1)}>
          Next Cup of Quotes →
        </button>
      </div>
    </div>
  );
}

export default App;