import './index.css'

const CategoryTabs = props => {
  const {menuList, activeTab, changeTab} = props

  return (
    <div className="tabs-container">
      {menuList.map(tab => (
        <button
          type="button"
          key={tab.menu_category_id}
          className={activeTab === tab.menu_category ? 'active-tab' : ''}
          onClick={() => changeTab(tab.menu_category)}
        >
          {tab.menu_category}
        </button>
      ))}
    </div>
  )
}

export default CategoryTabs
