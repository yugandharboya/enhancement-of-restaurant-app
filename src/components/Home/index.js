import {Component} from 'react'
import Header from '../Header'
import CategoryTabs from '../CategoryTabs'
import DishList from '../DishList'
import './index.css'

const dishesApiUrl =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

class Home extends Component {
  state = {
    menuList: [],
    activeTab: '',
    dishCounts: {},
  }

  componentDidMount() {
    this.getMenu()
  }

  getMenu = async () => {
    const response = await fetch(dishesApiUrl)
    const data = await response.json()

    const categories = data[0].table_menu_list

    this.setState({
      menuList: categories,
      activeTab: categories[0].menu_category,
    })
  }

  changeTab = tab => {
    this.setState({activeTab: tab})
  }

  increaseCount = id => {
    this.setState(prev => {
      const newCount = (prev.dishCounts[id] || 0) + 1
      return {
        dishCounts: {...prev.dishCounts, [id]: newCount},
      }
    })
  }

  decreaseCount = id => {
    this.setState(prev => {
      const current = prev.dishCounts[id] || 0

      if (current === 0) {
        return prev
      }

      return {
        dishCounts: {...prev.dishCounts, [id]: current - 1},
      }
    })
  }

  render() {
    const {menuList, activeTab, dishCounts} = this.state

    const activeCategory = menuList.find(
      each => each.menu_category === activeTab,
    )

    return (
      <div className="home-container">
        <Header />

        <CategoryTabs
          menuList={menuList}
          activeTab={activeTab}
          changeTab={this.changeTab}
        />

        <DishList
          dishes={activeCategory ? activeCategory.category_dishes : []}
          dishCounts={dishCounts}
          increaseCount={this.increaseCount}
          decreaseCount={this.decreaseCount}
        />
      </div>
    )
  }
}

export default Home
