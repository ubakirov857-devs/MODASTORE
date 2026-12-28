import { useState } from  'react';
import './App.css';
import Catalog from "./Catalog";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
};

const products: Product[] = [
  {
    id: 1,
    name: 'Мужская куртка',
    price: 4500,
    category: 'Мужчинам',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    name: 'Женский свитер',
    price: 2800,
    category: 'Женщинам',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    name: 'Кроссовки',
    price: 5200,
    category: 'Обувь',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    name: 'Белая футболка',
    price: 1200,
    category: 'Мужчинам',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    name: 'Женская сумка',
    price: 3500,
    category: 'Аксессуары',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    name: 'Женское платье',
    price: 3900,
    category: 'Женщинам',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
  },
];

function App() {
  const [cart, setCart] =
useState<Product[]>([]);
  const [category, setCategory] =
useState('Все');
const [customerName, setCustomerName] =
useState('');
const [phone, setPhone] = useState('');
const [address, setAddress] =
useState('');
const [orderPlaced, setOrderPlaced] =
useState(false);

const categories = [
  'Все',
  'Мужчинам',
  'Женщинам',
  'Обувь',
  'Аксессуары'
];

const filteredProducts =
  category === 'Все'
    ? products
    : products.filter((product) =>
product.category === category);

  function addToCart(product: Product) {
    setCart([...cart, product]);
  }

  return (
    <div className="App">
      <header className="header">
        <h1>MODA STORE</h1>

        <nav>
          <a href="#home">Главная</a>
          <a href="#catalog">Каталог</a>
          <a href="#about">О нас</a>
        </nav>

        <div className="cart">
             Корзина: {cart.length}
        </div>
      </header>

      <section className="hero"
id="home">
        <div>
          <p className="subtitle">НОВАЯ КОЛЛЕКЦИЯ 2026</p>
          <h2>Твой стиль.<br />Твои правила.</h2>
          <p>Открой для себя новый уровень стиля и комфорта.</p>
          <a className="hero-button" href="#catalog">Перейти к каталогу</a>
        </div>
      </section>
      
      <Catalog />
      <main className="catalog" id="catalog">
        <h2 style={{ color: "#111111" }}>Наш каталог</h2>
        <p>Выбирай товары, которые тебе нравятся!</p>

        <div className="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? 'active' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="products">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.price.toLocaleString('ru-RU')} сом</p>
                <button onClick={() => addToCart(product)}>Добавить в корзину
                </button>
              </div>
            </div>
          ))}
        </div>

        <section className="cart-section">
  <h2>🛒 Твоя корзина</h2>

  {cart.length === 0 ? (
    <p>Корзина пока пустая.</p>
  ) : (
    <>
      {cart.map((item, index) => (
        <p key={index}>
          {item.name} — {item.price.toLocaleString('ru-RU')} сом
        </p>
      ))}

      <h3>
        Итого: {cart.reduce(
          (sum, item) => sum + item.price, 0
        ).toLocaleString('ru-RU')} сом
      </h3>

      <h2>Оформление заказа</h2>

      {orderPlaced ? (
        <div className="success-message">
          <h3>Заказ оформлен!</h3>
          <p>Спасибо за покупку в MODA STORE.</p>
          <button onClick={() => {
            setCart([]);
            setOrderPlaced(false);
            setCustomerName('');
            setPhone('');
            setAddress('');
          }}>
            Завершить
          </button>
        </div>
      ) : (
        <form
          className="order-form"
          onSubmit={(e) => {
            e.preventDefault();

            if (
              !customerName.trim() ||
              !phone.trim() ||
              !address.trim()
            ) {
              alert('Все поля должны быть заполнены!');
              return;
            }

            setOrderPlaced(true);
          }}
        >
          <input
            type="text"
            placeholder="Ваше имя"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Номер телефона"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <textarea
            placeholder="Адрес доставки"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <button type="submit">
            Подтвердить заказ
          </button>
        </form>
      )}
    </>
  )}
</section>
  </main>

      <footer id="about">
        <h2>MODA STORE</h2>
        <p>Твой стиль начинается здесь.</p>
        <p>2026 MODA STORE</p>
      </footer>
    </div>
  );
}

export default App; 

