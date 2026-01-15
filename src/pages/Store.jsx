import React from 'react';
import "./Store.css";
import eggs from "../assets/img/eggs.jpg";
import veggies from "../assets/img/veggies.jpg";
import chicken from "../assets/img/chicken.jpg";
import water from "../assets/img/water.png";
import Footer from '../components/Footer';

const Store = () => {
  return (
    <div>
      <header>
        <h2>Welcome to Our Store</h2>
          <p>Here you'll find products made by our talented learners. All purchases support the school community.</p>
      </header>

        <section className="product-section">
          <h2>Featured Products</h2>
          <div className="product-grid">
            {/* Product 1 */}
            <div className="product-card">
              <img src={veggies} alt="Veggies" />
              <h3>Fresh Veggies</h3>
              <p>Fresh vegetables grown by learners.</p>
              <button className="buy-btn">Buy Now</button>
            </div>

            {/* Product 2 */}
            <div className="product-card">
              <img src={eggs} alt="Eggs" />
              <h3>Organic Eggs</h3>
              <p>Free-range eggs from our school's farm.</p>
              <button className="buy-btn">Buy Now</button>
            </div>

            {/* Product 3 */}
            <div className="product-card">
              <img src={chicken} alt="Chickens" />
              <h3>Free-range Chickens</h3>
              <p>Chickens raised by students.</p>
              <button className="buy-btn">Buy Now</button>
            </div>

            {/* Product 4 */}
            <div className="product-card">
              <img src={water} alt="Water" />
              <h3>Pure Water</h3>
              <p>Purified and bottled by our learners.</p>
              <button className="buy-btn">Buy Now</button>
            </div>
          </div>
        </section>
        <Footer />
    </div>
  );
};

export default Store;
