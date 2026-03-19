import { useState } from "react";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [cocktails, setCocktails] = useState([]);
  const [drink, setDrink] = useState(null);

  const getCocktails = async () => {
    const res = await fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita");
    const data = await res.json();
    setCocktails(data.drinks);
    setPage("products");
  };

  const getDetails = async (id) => {
    const res = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`);
    const data = await res.json();
    setDrink(data.drinks[0]);
    setPage("details");
  };

  return (
    <div className="app-wrapper">
      <nav className="navbar">
        <h2 className="logo">Mix<span>Master</span></h2>
        <ul>
          <li onClick={() => setPage("home")}>Главная</li>
          <li onClick={() => setPage("about")}>О нас</li>
          <li onClick={getCocktails}>Коктейли</li>
        </ul>
      </nav>

      <div className="container">
        {page === "home" && (
          <section className="hero">
            <div className="hero-content">
              <h1>Погрузись в мир <br/><span>Вкуса</span></h1>
              <p>Открой для себя лучшие рецепты коктейлей в неоновом стиле.</p>
              <button className="btn-primary" onClick={getCocktails}>Начать поиск</button>
            </div>
          </section>
        )}

        {page === "about" && (
          <section className="about-glass">
            <h2>О проекте</h2>
            <p>Мы создали это пространство для истинных ценителей эстетики и вкуса. Каждая карточка — это билет в мир ярких эмоций.</p>
          </section>
        )}

        {page === "products" && (
          <section className="products-section">
            <h2 className="section-title">Наша коллекция</h2>
            <div className="glass-grid">
              {cocktails.map((c) => (
                <div className="neon-card" key={c.idDrink}>
                  <div className="img-container">
                    <img src={c.strDrinkThumb} alt={c.strDrink} />
                  </div>
                  <div className="card-info">
                    <h3>{c.strDrink}</h3>
                    <span className="badge">{c.strCategory}</span>
                    <button className="btn-outline" onClick={() => getDetails(c.idDrink)}>Рецепт</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "details" && drink && (
          <section className="details-view">
            <button className="btn-back" onClick={() => setPage("products")}>← Назад</button>
            <div className="details-card">
              <img src={drink.strDrinkThumb} alt="" />
              <div className="details-info">
                <h2>{drink.strDrink}</h2>
                <div className="tags">
                   <span>{drink.strCategory}</span>
                   <span>{drink.strAlcoholic}</span>
                </div>
                <p className="instruction-text">{drink.strInstructions}</p>
                <div className="glass-type">Подавать в: <b>{drink.strGlass}</b></div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}