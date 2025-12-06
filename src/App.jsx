import { useState, useEffect } from 'react'
import './App.css'
import CardGrid from './CardGrid'


function App() {
  const [cards, setCards] = useState([]);
  const [clickedCards, setClickedCards] = useState([]);

  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [isWin, setIsWin] = useState(false);

  useEffect(() => {
    async function fetchCards() {
      const ids = [2, 4, 7, 12, 15, 19, 25, 32, 45, 99, 77, 120];

      const results = await Promise.all(ids.map(
        async id => {
          const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
            .then(data => data.json());

          return {
            id: id,
            name: res.name,
            image: res.sprites.front_default
          }
        }))

      setCards(shuffle(results));
    }

    fetchCards();
  }, [])

  function onClickHandler(id){
    if (isWin) return; // ignore clicks after win until restart
    // if this id is already in clickedCards -> reset
    if (clickedCards.some(cardId => cardId === id)){
      if (score > bestScore) setBestScore(score);
      setScore(0);
      setClickedCards([]);
      setIsWin(false);
      // reshuffle after reset
      setCards(prev => shuffle(prev));
      return;
    }

    // not clicked yet
    const newScore = score + 1;
    setScore(prev => prev + 1);
    setClickedCards(prev => [...prev, id]);
    setCards(prev => shuffle(prev));

    // if player has clicked all unique cards -> win
    if (newScore === cards.length) {
      if (newScore > bestScore) setBestScore(newScore);
      setIsWin(true);
    }
  }


  return (
    <>
      <div className='header'>
        <h2 className='title'>Memory Game</h2>
        <div>
          <span className='score'>Score: {score}</span>
          <span className='best-score'>Best Score: {bestScore}</span>
        </div>
      </div>
      {isWin && (
        <div className="win-banner" style={{textAlign: 'center', margin: '12px'}}>
          <strong>You win! 🎉</strong>
          <button style={{marginLeft: '12px'}} onClick={() => {
            // restart the game
            setScore(0);
            setClickedCards([]);
            setIsWin(false);
            setCards(prev => shuffle(prev));
          }}>Restart</button>
        </div>
      )}
      
      <CardGrid cards={cards} onClickHandler={onClickHandler} />
    </>
  )
}



function shuffle(array) {
  // use a copy and Fisher-Yates shuffle
  const a = Array.isArray(array) ? array.slice() : [];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}




export default App;