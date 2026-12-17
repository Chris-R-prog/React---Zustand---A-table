import { HttpResponse, http } from "msw";
import { describe, expect, test } from "vitest";
import { server } from "../mocks/server";
import { getMealsByCategory, searchMeals } from "../../services/mealApi";

describe("mealApi", () => {
  test("récupère les recettes de la catégorie demandée", async () => {
    const meals = await getMealsByCategory("Pasta");

    expect(meals).toHaveLength(2);
    expect(meals.map((meal) => meal.strMeal)).toEqual([
      "Spaghetti",
      "Lasagnes",
    ]);
  });

  test("retourne un tableau vide lorsque l'API renvoie meals à null", async () => {
    const meals = await searchMeals("recette-introuvable");

    expect(meals).toEqual([]);
  });

  test("retourne le résultat d'une recherche", async () => {
    const meals = await searchMeals("chicken");

    expect(meals).toEqual([
      expect.objectContaining({ idMeal: "3", strMeal: "Poulet rôti" }),
    ]);
  });

  test("signale une erreur lorsque l'API répond en échec", async () => {
    server.use(
      http.get("*/search.php", () =>
        HttpResponse.json({ message: "Erreur" }, { status: 503 }),
      ),
    );

    await expect(searchMeals("chicken")).rejects.toThrow(
      "Impossible de récupérer les recettes",
    );
  });
});
