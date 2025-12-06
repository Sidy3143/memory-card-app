import Card from "./Card.jsx"

function CardGrid({ cards , onClickHandler}) {

  return (
    <div className="card-container">
        {cards && cards.map(card => (
            <Card key={card.id} id={card.id} card={card} onClickHandler={onClickHandler} />
        ))}
    </div>
  )
}

export default CardGrid;