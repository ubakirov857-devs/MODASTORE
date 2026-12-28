import { useState } from 'react';

const products = [
  {
    id: 1,
    name: 'Ак футболка',
    category: 'Футболка',
    price: 1200,
    image:
'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600'
  },
  {
    id: 2,
    name: 'Кара сумка',
    category: 'Сумка',
    price: '2500',
    image:
'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600'
  },
  {
    id: 3,
    name: 'Ак кроссовка',
    category: 'Бут кийим',
    price: 3500,
    image:
'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'
  },
  {
    id: 4,
    name: 'Кара худи',
    category: 'Кийим',
    price: 2000,
    image:
'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600'
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState('Баары');

  const categories = ['Баары', 'Футболка', 'Сумка', 'Бут кийим', 'Кийим',];

  const filtered = category === 'Баары'
    ? products
    : products.filter(p => p.category === category);

    function addToCart(product) {
      setCart([...cart, product]);
    }

    return (
      <div style={{fontFamily: 'Arial', padding: '25px', background: '#f5f5f5', minHeight: '100vh'}}>

        <header style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center',}}>
          <h1>STYLE SHOP</h1>
          <h3> Корзина: {cart.length}</h3>
        </header>

        <h2>Биздин товарлар</h2>

        <div style={{display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '25px'}}>
          {categories.map(c => (
            <button key={c} onClick={() =>
setCategory(c)}
            style={{padding: '12px 20px', cursor: 'pointer', border: 'none', borderRadius: '8px', background: category === c ? '#111' : 'white', color: category === c ? 'white' : '#111'}}>
            {c}
          </button>
        ))}
      </div>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px, 1fr))', gap: '20px'}}>
        {filtered.map((product) => (
          <div key={product.id} 
style={{background: 'white', padding: '15px', borderRadius: '12px'}}>
            <img src={product.image}alt={product.name}
              onClick={() => setSelected(product)}
              style={{width: '100%', height: '230px', objectFit: 'cover', borderRadius: '8px', cursor: 'pointer'}} />

            <h3>{product.name}</h3>

<p>{product.price.toLocaleString()} com</p>

            <button onClick={() => setSelected(product)}
              style={{padding: '10px', width: '100%', marginTop: '8px', background: '#111', color: 'white', cursor: 'pointer'}}>
              Корзинага кошуу
            </button>
          </div>
        ))}
      </div>

      {selected && (
        <div style={{position: 'fixed', inset: 0, background: '#0009', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px'}}>
          <div style={{background: 'white', padding: '25px', borderRadius: '15px', maxWidth: '400px', width: '100%'}}>
            img src={selected.image} alt={selected.name} style={{width: '100%', borderRadius: '10px'}}
            <h2>{selected.name}</h2>
            <p>Категория:{selected.category}</p>

<h3>{selected.price.toLocaleString()} com</h3>
            <button onClick={() => addToCart(selected)}>Корзинага кошуу</button>
            <button onClick={() => setSelected(null)} style={{marginLeft: '10px'}}>Жабуу</button>
          </div>
        </div>
      )}

      <h2>Сенин корзинан</h2>
      {cart.map((item, index) => (
        <p key={index}>{item.name} - {item.price.toLocaleString()} com</p>
      ))}
      
      <h3>Жалпы сумма: {cart.reduce((sum,item) => sum + item.price,0).toLocaleString()} com</h3>
    </div>
    );
}

export default App;