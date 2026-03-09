import {AiOutlineShoppingCart} from 'react-icons/ai'
import './index.css'

const Header = props => {
  const {cartCount} = props

  return (
    <div className="header">
      <h1>UNI Resto Cafe</h1>

      <div className="cart-section">
        <p>My Orders</p>

        <div className="cart-icon">
          <AiOutlineShoppingCart size={24} />
          <span className="cart-count">{cartCount}</span>
        </div>
      </div>
    </div>
  )
}

export default Header
