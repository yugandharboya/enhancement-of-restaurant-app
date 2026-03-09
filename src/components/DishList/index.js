import DishItem from '../DishItem'
import './index.css'

const DishList = props => {
  const {dishes, dishCounts, increaseCount, decreaseCount} = props

  return (
    <div>
      {dishes.map(eachDish => (
        <DishItem
          key={eachDish.dish_id}
          dish={eachDish}
          count={dishCounts[eachDish.dish_id] || 0}
          increaseCount={increaseCount}
          decreaseCount={decreaseCount}
        />
      ))}
    </div>
  )
}

export default DishList
