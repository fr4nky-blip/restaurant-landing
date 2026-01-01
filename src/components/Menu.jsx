function Menu() {
  return (
    <section className="menu" id="menu">
      <h2>Our Menu</h2>

      <div className="menu-items">
        <div className="menu-card">
          <img
            src="https://shop.sresthproducts.com/wp-content/uploads/2024/12/masala-dosa.jpg"
            alt="Masala Dosa"
          />
          <h3>Masala Dosa</h3>
          <p>Crispy dosa with spiced potato filling</p>
          <span>₹150</span>
        </div>

        <div className="menu-card">
          <img
            src="https://www.neetapatel.com.au/wp-content/uploads/2024/12/Idli-Sambar-02-980x551.jpg"
            alt="Idli Sambar"
          />
          <h3>Idli Sambar</h3>
          <p>Steamed rice cakes with sambar & chutney</p>
          <span>₹120</span>
        </div>

        <div className="menu-card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Medu_Vadas.JPG/960px-Medu_Vadas.JPG"
            alt="Vada"
          />
          <h3>Vada</h3>
          <p>Crispy lentil fritters served hot</p>
          <span>₹90</span>
        </div>

        <div className="menu-card">
          <img
            src="https://images.indianexpress.com/2024/03/indian-filter-coffee.jpg?w=1600"
            alt="Filter Coffee"
          />
          <h3>Filter Coffee</h3>
          <p>Traditional South Indian filter coffee</p>
          <span>₹60</span>
        </div>
      </div>
    </section>
  )
}

export default Menu
