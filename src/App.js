import {useEffect, useState} from 'react'
import Header from './components/Header'
import CategoryTabs from './components/CategoryTabs'
import DishList from './components/DishList'
import './App.css'

const App = () => {
  const [menuList, setMenuList] = useState([])
  const [activeTab, setActiveTab] = useState('')
  const [cartCount, setCartCount] = useState(0)
  const [dishCounts, setDishCounts] = useState({})
  const dishesApiUrl =
    'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

  useEffect(() => {
    const getMenu = async () => {
      const response = await fetch(dishesApiUrl)
      const data = await response.json()

      const categories = data[0].table_menu_list
      setMenuList(categories)
      setActiveTab(categories[0].menu_category)
    }

    getMenu()
  }, [])

  const changeTab = tab => {
    setActiveTab(tab)
  }

  const increaseCount = id => {
    setDishCounts(prev => {
      const newCount = (prev[id] || 0) + 1
      setCartCount(prevCart => prevCart + 1)
      return {...prev, [id]: newCount}
    })
  }

  const decreaseCount = id => {
    if (!dishCounts[id]) {
      return
    }
    setDishCounts(prev => {
      const newCount = prev[id] - 1
      setCartCount(prevCart => prevCart - 1)
      return {...prev, [id]: newCount}
    })
  }

  const activeCategory = menuList.find(item => item.menu_category === activeTab)

  return (
    <div className="app-container">
      <div className="app-content">
        <Header cartCount={cartCount} />

        <CategoryTabs
          menuList={menuList}
          activeTab={activeTab}
          changeTab={changeTab}
        />

        <DishList
          dishes={activeCategory ? activeCategory.category_dishes : []}
          dishCounts={dishCounts}
          increaseCount={increaseCount}
          decreaseCount={decreaseCount}
        />
      </div>
    </div>
  )
}

export default App
