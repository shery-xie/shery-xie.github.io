import recipes from '../recipes.json';

export default function Recipes() {
  if (!recipes.length) return <p className="empty-state">No recipes yet.</p>;

  return recipes.map(({ title, servings, ingredients, steps }, index) => (
    <details className="recipe" name="recipes" open={index === 0} key={title}>
      <summary>
        {title}
        {servings && <span className="entry-period">Serves {servings}</span>}
      </summary>
      <div className="recipe-content">
        <section>
          <h2>Ingredients</h2>
          <ul className="highlights">
            {ingredients.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </section>
        <section>
          <h2>Method</h2>
          <ol className="highlights">
            {steps.map((step, i) => <li key={i}>{step}</li>)}
          </ol>
        </section>
      </div>
    </details>
  ));
}
