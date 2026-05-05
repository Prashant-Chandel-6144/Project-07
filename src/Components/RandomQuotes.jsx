function RandomQuotes({ author, content }) {
  return (
    <div className="quote-card">
      <p className="quote-content">"{content}"</p>
      <p className="quote-author">— {author}</p>
    </div>
  );
}

export default RandomQuotes;