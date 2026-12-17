import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";

import RecipeGrid from "../../components/recipes/RecipeGrid";

describe("RecipeGrid", () => {
  test("affiche un message si aucune recette n'est disponible", () => {
    render(<RecipeGrid meals={[]} />);

    expect(
      screen.getByText("Aucune recette trouvée pour le moment."),
    ).toBeInTheDocument();
  });

  test("limite l'affichage aux douze premières recettes", () => {
    const meals = Array.from({ length: 14 }, (_, index) => ({
      idMeal: String(index + 1),
      strMeal: `Recette ${index + 1}`,
      strMealThumb: `https://example.test/recette-${index + 1}.jpg`,
    }));

    render(
      <MemoryRouter>
        <RecipeGrid meals={meals} />
      </MemoryRouter>,
    );

    expect(screen.getAllByRole("article")).toHaveLength(12);
    expect(
      screen.getByRole("heading", { level: 3, name: "Recette 12" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 3, name: "Recette 13" }),
    ).not.toBeInTheDocument();
  });
});
