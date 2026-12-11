import { useState } from "react";
import { products, categories, money, photo, fallback } from "./data.js";

function Img(props) {
  return (
    <img
      {...props}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = fallback;
      }}
    />
  );
}

export default function App() {
  const [cat, setCat] = useState("Бүгд");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState({}); // { id: тоо }
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const list = products.filter(
    (p) => (cat === "Бүгд" || p.cat === cat) && p.name.toLowerCase().includes(query.toLowerCase())
  );
  const items = products.filter((p) => cart[p.id]);
  const count = items.reduce((s, p) => s + cart[p.id], 0);
  const total = items.reduce((s, p) => s + cart[p.id] * p.price, 0);

  const change = (id, d) => {
    setSent(false);
    setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] || 0) + d) }));
  };

  const order = (e) => {
    e.preventDefault();
    setCart({});
    setSent(true);
  };

  return (
    <>
      <header>
        <a href="#top" className="logo">Урлан</a>
        <nav>
          <a href="#shop">Бүтээлүүд</a>
          <a href="#about">Бидний тухай</a>
          <button onClick={() => setCartOpen(true)}>Сагс ({count})</button>
        </nav>
      </header>

      <section className="hero" id="top">
        <div>
          <h1>Гараар бүтсэн гоё зүйлс</h1>
          <p>Монгол урчуудын гоёл чимэглэл, эсгий болон гэр ахуйн бүтээлийг нэг дороос.</p>
          <a className="btn" href="#shop">Бүтээл үзэх</a>
        </div>
        <Img src={photo("hero.jpg")} alt="Гар урлалын гоёл" />
      </section>

      <main id="shop">
        <h2>Бүтээлүүд</h2>
        <div className="filters">
          {categories.map((c) => (
            <button key={c} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>{c}</button>
          ))}
          <input placeholder="Нэрээр хайх" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>

        {list.length === 0 && <p>Илэрц алга. Өөр нэрээр хайгаарай.</p>}
        <div className="grid">
          {list.map((p) => (
            <article key={p.id}>
              <Img src={p.img} alt={p.name} loading="lazy" onClick={() => setSelected(p)} />
              <h3>{p.name}</h3>
              <p>{money(p.price)}</p>
              <button className="btn" onClick={() => change(p.id, 1)}>Сагсанд нэмэх</button>
              <button onClick={() => setSelected(p)}>Дэлгэрэнгүй</button>
            </article>
          ))}
        </div>
      </main>

      <section className="about" id="about">
        <h2>Бидний тухай</h2>
        <p>Урлан бол гар урчууд болон худалдан авагчдыг холбох платформ. Бүтээл бүр цөөн тоогоор, анхаарал халамжтайгаар урлагддаг.</p>
      </section>

      <footer>© 2026 Урлан. Бие даалтын төсөл.</footer>

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <Img src={selected.img} alt={selected.name} />
            <h3>{selected.name}</h3>
            <p>{selected.desc}</p>
            <p><b>{money(selected.price)}</b></p>
            <button className="btn" onClick={() => { change(selected.id, 1); setSelected(null); }}>Сагсанд нэмэх</button>
            <button onClick={() => setSelected(null)}>Хаах</button>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Таны сагс</h3>
            {sent && <p>Захиалга бүртгэгдлээ (туршилтын горим).</p>}
            {!sent && items.length === 0 && <p>Сагс хоосон байна.</p>}
            {items.map((p) => (
              <div className="row" key={p.id}>
                <span>{p.name}</span>
                <button onClick={() => change(p.id, -1)}>−</button>
                <b>{cart[p.id]}</b>
                <button onClick={() => change(p.id, 1)}>+</button>
              </div>
            ))}
            {items.length > 0 && (
              <form onSubmit={order}>
                <p><b>Нийт: {money(total)}</b></p>
                <input required placeholder="Нэр" />
                <input required type="tel" pattern="[0-9]{8}" placeholder="Утас (8 орон)" />
                <input required placeholder="Хүргэлтийн хаяг" />
                <button className="btn">Захиалах</button>
              </form>
            )}
            <button onClick={() => setCartOpen(false)}>Хаах</button>
          </div>
        </div>
      )}
    </>
  );
}