import React from 'react';
import './Summary.css';

const Summary = ({ liked, onRestart }) => {
  return (
    <div className="summary-container">
      <h2>Summary</h2>
      <p>You liked {liked.length} {liked.length === 1 ? 'cat' : 'cats'}!</p>
      <div className="summary-cats">
        {liked.map((url, idx) => (
          <img key={idx} src={url} alt={`Liked cat ${idx + 1}`} />
        ))}
      </div>
      <button className="summary-restart" onClick={onRestart}>Try Again</button>
    </div>
  );
};

export default Summary;
