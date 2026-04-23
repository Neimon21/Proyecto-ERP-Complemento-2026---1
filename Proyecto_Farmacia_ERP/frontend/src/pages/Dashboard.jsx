import "../styles/home.css";

function Home() {
  const cards = [
    { title: "Productos", value: 128 },
    { title: "Ventas Hoy", value: 24 },
    { title: "Clientes", value: 56 },
    { title: "Stock Bajo", value: 8 },
  ];

  return (
    <div className="container">
      <aside className="sidebar">
        <h2 className="logo">Farmacia ERP</h2>

        <nav className="nav">
          <a href="#" className="link">Dashboard</a>
          <a href="#" className="link">Productos</a>
          <a href="#" className="link">Categorías</a>
        </nav>
      </aside>

      <main className="main">
        <header className="header">
          <h1>Dashboard</h1>
          <span>Bienvenido</span>
        </header>

        <section className="cards">
          {cards.map((card) => (
            <div key={card.title} className="card">
              <h3 className="cardTitle">{card.title}</h3>
              <p className="cardValue">{card.value}</p>
            </div>
          ))}
        </section>

        <section className="panel">
          <h2>Resumen</h2>
          <p>Aquí irán reportes.</p>
        </section>
      </main>
    </div>
  );
}

export default Home;