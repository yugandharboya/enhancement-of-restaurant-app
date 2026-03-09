import CartContext from '../../context/CartContext'
import './index.css'

const DishItem = props => {
  const {dish, count, increaseCount, decreaseCount} = props

  const {
    dish_id: dishId,
    dish_name: dishName,
    dish_price: dishPrice,
    dish_currency: dishCurrency,
    dish_description: dishDescription,
    dish_calories: dishCalories,
    dish_image: dishImage,
    dish_Availability: dishAvailability,
    addonCat,
  } = dish

  return (
    <CartContext.Consumer>
      {value => {
        const {addCartItem} = value

        const onAddCart = () => {
          addCartItem({...dish, quantity: count})
        }

        return (
          <div className="dish-card">
            <div className="dish-details">
              <h1>{dishName}</h1>

              <p>
                {dishCurrency} {dishPrice}
              </p>

              <p>{dishDescription}</p>

              <p>{dishCalories} calories</p>

              {dishAvailability ? (
                <div className="quantity-container">
                  <button type="button" onClick={() => decreaseCount(dishId)}>
                    -
                  </button>

                  <p>{count}</p>

                  <button type="button" onClick={() => increaseCount(dishId)}>
                    +
                  </button>
                </div>
              ) : (
                <p>Not available</p>
              )}

              {addonCat.length > 0 && <p>Customizations available</p>}

              {dishAvailability && count > 0 && (
                <button type="button" onClick={onAddCart}>
                  ADD TO CART
                </button>
              )}
            </div>

            <img src={dishImage} alt={dishName} className="dish-image" />
          </div>
        )
      }}
    </CartContext.Consumer>
  )
}

export default DishItem
