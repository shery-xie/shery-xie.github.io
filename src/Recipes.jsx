import { useState } from 'react';
import recipes from '../recipes.json';

function LemonBranch() {
  return (
    <svg className="lemon" viewBox="0 0 200 132" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 96Q58 41 134 35M80 48Q94 28 119 19M55 61Q83 62 93 78" />
      <path d="M43 70Q30 35 79 11Q78 53 43 70ZM43 70Q49 45 68 26M61 35l1 11 10-7M48 42l6 12 10-4" />
      <path d="M86 43Q101 0 159 9Q136 37 86 43ZM100 30Q114 22 143 13M111 17l1 7 16 1M129 12l-2 6 10 1" />
      <path d="M55 62Q34 103 7 116Q10 75 55 62ZM15 104L45 72M23 86l2 7 8-2" />
      <path d="M89 77Q58 70 40 109Q78 109 89 77ZM49 103Q68 86 89 77M63 88l6 3-2 8M78 80l1 5-2 7" />
      <g stroke="var(--B)">
        <path d="M130 36C159 26 181 46 182 67C183 81 191 80 186 88C183 92 179 88 169 94C139 111 103 89 108 58Q109 42 130 36Z" />
        <path d="M114 65Q116 88 142 94M119 73l2 4m4 3 2 3m3 4 3 1m2-5 1 1m5 5 2 1m7 3h3m7-4 1-1m-37-21 1 1m-6-8v1m54 21 3-2M140 40q8-1 13 2" />
      </g>
      <path d="M126 36l-9-3 4 5-10 4 10-1 1 6 4-8 7-1Z" fill="var(--C)" />
    </svg>
  );
}

export default function Recipes() {
  const [index, setIndex] = useState(0);
  if (!recipes.length) return <p className="empty-state">No recipes yet.</p>;

  const { title, servings, ingredients, steps } = recipes[index];
  const number = i => String(i + 1).padStart(2, '0');

  return (
    <div className="cookbook">
      <aside>
        <h1>Family recipes</h1>
        <nav aria-label="Family recipes">
          {recipes.map((recipe, i) => (
            <button key={recipe.title} aria-current={i === index ? 'true' : undefined}
              onClick={() => setIndex(i)}>
              <span>{number(i)}</span>{recipe.title}
            </button>
          ))}
        </nav>
        <select aria-label="Choose a recipe" value={index} onChange={e => setIndex(Number(e.target.value))}>
          {recipes.map((recipe, i) => <option key={recipe.title} value={i}>{recipe.title}</option>)}
        </select>
      </aside>
      <article className="recipe" key={index}>
        <header>
          <div>
            <p className="eyebrow">Recipe No. {number(index)}</p>
            <h2 aria-live="polite">{title}</h2>
            <div className="recipe-meta">
              {servings && <span>Serves {servings}</span>}
              <span>{ingredients.length} ingredients</span>
              <span>{steps.length} steps</span>
              <button onClick={() => window.print()}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6zM17 11h2" />
                </svg>Print
              </button>
            </div>
          </div>
          <LemonBranch />
        </header>
        <div className="recipe-content">
          <section>
            <h3>Ingredients</h3>
            <ul>
              {ingredients.map((item, i) => (
                <li key={i}><label><input type="checkbox" /><span>{item}</span></label></li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Method</h3>
            <ol>
              {steps.map((step, i) => <li key={i}>{step}</li>)}
            </ol>
          </section>
        </div>
      </article>
    </div>
  );
}
