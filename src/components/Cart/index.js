import CartContext from '../../context/CartContext'
import Header from '../Header'
import CartItem from '../CartItem'
import './index.css'

const Cart = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList, removeAllCartItems} = value

      if (cartList.length === 0) {
        return (
          <>
            <Header />
            <div className="cart-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
                alt="empty cart"
              />
            </div>
          </>
        )
      }

      return (
        <>
          <Header />
          <div className="cart-container">
            <button type="button" onClick={removeAllCartItems}>
              Remove All
            </button>

            {cartList.map(each => (
              <CartItem key={each.dish_id} item={each} />
            ))}
          </div>
        </>
      )
    }}
  </CartContext.Consumer>
)

export default Cart
