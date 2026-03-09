import {Component} from 'react'
import {BrowserRouter, Route, Switch, Redirect} from 'react-router-dom'
import CartContext from './context/CartContext'
import Login from './components/Login'
import Home from './components/Home'
import Cart from './components/Cart'
import ProtectedRoute from './components/ProtectedRoute'

class App extends Component {
  state = {
    cartList: [],
  }

  addCartItem = item => {
    const {cartList} = this.state
    const existingItem = cartList.find(each => each.dish_id === item.dish_id)

    if (existingItem) {
      this.incrementCartItemQuantity(item.dish_id)
    } else {
      const updatedItem = {...item, quantity: 1}
      this.setState(prev => ({cartList: [...prev.cartList, updatedItem]}))
    }
  }

  removeCartItem = id => {
    this.setState(prev => ({
      cartList: prev.cartList.filter(each => each.dish_id !== id),
    }))
  }

  incrementCartItemQuantity = id => {
    this.setState(prev => ({
      cartList: prev.cartList.map(each =>
        each.dish_id === id ? {...each, quantity: each.quantity + 1} : each,
      ),
    }))
  }

  decrementCartItemQuantity = id => {
    const {cartList} = this.state
    const item = cartList.find(each => each.dish_id === id)

    if (item.quantity === 1) {
      this.removeCartItem(id)
    } else {
      this.setState(prev => ({
        cartList: prev.cartList.map(each =>
          each.dish_id === id ? {...each, quantity: each.quantity - 1} : each,
        ),
      }))
    }
  }

  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
          removeAllCartItems: this.removeAllCartItems,
        }}
      >
        <BrowserRouter>
          <Switch>
            <Route exact path="/login" component={Login} />

            <ProtectedRoute exact path="/" component={Home} />

            <ProtectedRoute exact path="/cart" component={Cart} />

            <Redirect to="/login" />
          </Switch>
        </BrowserRouter>
      </CartContext.Provider>
    )
  }
}

export default App
