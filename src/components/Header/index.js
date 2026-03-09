import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {AiOutlineShoppingCart} from 'react-icons/ai'
import CartContext from '../../context/CartContext'
import './index.css'

const Header = props => {
  const {history} = props

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  const onClickCart = () => {
    history.push('/cart')
  }

  const onClickHome = () => {
    history.push('/')
  }

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value

        return (
          <nav className="header-container">
            <h1 onClick={onClickHome}>UNI Resto Cafe</h1>

            <div className="header-right">
              <p>My Orders</p>

              <button type="button" data-testid="cart" onClick={onClickCart}>
                <AiOutlineShoppingCart size={25} />
                <span>{cartList.length}</span>
              </button>

              <button type="button" onClick={onClickLogout}>
                Logout
              </button>
            </div>
          </nav>
        )
      }}
    </CartContext.Consumer>
  )
}

export default withRouter(Header)
