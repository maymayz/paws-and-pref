
import './App.css';
import CatSwiper from './CatSwiper';
import Summary from './Summary';


import React, { useState } from 'react';

function App() {
  const [liked, setLiked] = useState(null);

  const handleComplete = (likedCats) => {
    setLiked(likedCats);
  };

  const handleRestart = () => {
    setLiked(null);
  };

  return (
    <div className="App">
      <h1>Paws and Preferences</h1>
      {liked === null ? (
        <CatSwiper onComplete={handleComplete} />
      ) : (
        <Summary liked={liked} onRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;
