import { useState } from 'react';
import './ProductCard.css';

export default function ProductCard() {
  const [servings, setServings] = useState(1);
  const caloriesPerServing = 250;
  const totalCalories = servings * caloriesPerServing;

  return (
    <section className="product-card">
      <div className="product-card__header"><span className="product-card__emoji">🥗</span><h3>Греческий салат</h3></div>
      <p>Калорий на порцию: <strong>{caloriesPerServing} ккал</strong></p>
      <p>Порций: <strong>{servings}</strong></p>
      <div className="product-card__total">🔥 Всего: <strong>{totalCalories} ккал</strong></div>
      <div className="product-card__controls">
        <button type="button" className="btn btn--secondary" aria-label="Уменьшить количество порций" disabled={servings === 0} onClick={() => setServings(value => Math.max(0, value - 1))}>−</button>
        <button type="button" className="btn btn--primary" aria-label="Увеличить количество порций" onClick={() => setServings(value => value + 1)}>+</button>
      </div>
    </section>
  );
}
