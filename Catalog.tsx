import { useState } from "react";
import "./Catalog.css";

const products = [
  {
    name: "Classic T-Shirt",
    price: 1200,
    category: "Футболки",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  },
  {
    name: "Fashion Bag",
    price: 2500,
    category: "Сумки",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
  },
  {
    name: "White Sneakers",
    price: 3500,
    category: "Обувь",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    name: "Modern Hoodie",
    price: 2000,
    category: "Одежда",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
  },
];

function Catalog() {
  const [selected, setSelected] = useState("Все");
  const [cart, setCart] = useState<string[]>([]);

  const categories = ["Все", "Футболки", "Сумки", "Обувь", "Одежда"];

  const filtered =
    selected === "Все"
      ? products
      : products.filter((p) => p.category === selected);

  return (
    <section className="catalog-page" id="catalog">
      <h2 style={{ color: "#111111" }}>НАШ КАТАЛОГ</h2>
      <p>Выбери свой стиль</p>

      <div className="categories">
        {categories.map((category) => (
          <button
            key={category}
            className={selected === category ? "active" : ""}
            onClick={() => setSelected(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="catalog-products">
        {filtered.map((product) => (
          <div className="catalog-card" key={product.name}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price.toLocaleString("ru-RU")} сом</p>
            <button
              onClick={() => setCart([...cart, product.name])}
            >
              В корзину
            </button>
          </div>
        ))}
      </div>

      <div className="cart-info">
        Корзина: {cart.length} товар(ов)
      </div>
    </section>
  );
}

export default Catalog;