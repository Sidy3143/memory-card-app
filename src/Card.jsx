function Card({card, onClickHandler}) {

  return (
    <div className="card" onClick={()=> onClickHandler(card.id) }>
          <img src={card.image} alt={card.name}/>
          <h2 className="anime-name">{card.name}</h2>
    </div>
  )
}

export default Card;