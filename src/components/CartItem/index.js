import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = props => {
  const {item} = props

  const {
    dish_id: dishId,
    dish_name: dishName,
    dish_price: dishPrice,
    dish_currency: dishCurrency,
    dish_image: dishImage,
    quantity,
  } = item

  return (
    <CartContext.Consumer>
      {value => {
        const {
          incrementCartItemQuantity,
          decrementCartItemQuantity,
          removeCartItem,
        } = value

        return (
          <div className="cart-item">
            <img src={dishImage} alt={dishName} className="cart-img" />

            <p>{dishName}</p>

            <p>
              {dishCurrency} {dishPrice}
            </p>

            <button
              type="button"
              onClick={() => decrementCartItemQuantity(dishId)}
            >
              -
            </button>

            <p>{quantity}</p>

            <button
              type="button"
              onClick={() => incrementCartItemQuantity(dishId)}
            >
              +
            </button>

            <button type="button" onClick={() => removeCartItem(dishId)}>
              Remove
            </button>
          </div>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartItem
