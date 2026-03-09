import './index.css'

const DishItem = props => {
  const {dish, count, increaseCount, decreaseCount} = props

  const {
    dish_id,
    dish_name,
    dish_price,
    dish_description,
    dish_calories,
    dish_image,
    dish_Availability,
    addonCat,
  } = dish

  return (
    <div className="dish-card">
      <div className="dish-details">
        <h3>{dish_name}</h3>

        <p>Rs {dish_price}</p>

        <p>{dish_description}</p>

        <p>{dish_calories} calories</p>

        {dish_Availability ? (
          <div className="count-container">
            <button onClick={() => decreaseCount(dish_id)}>-</button>
            <p>{count}</p>
            <button onClick={() => increaseCount(dish_id)}>+</button>
          </div>
        ) : (
          <p className="not-available">Not available</p>
        )}

        {addonCat.length > 0 && (
          <p className="custom-text">Customizations available</p>
        )}
      </div>

      <img src={dish_image} alt={dish_name} className="dish-image" />
    </div>
  )
}

export default DishItem
