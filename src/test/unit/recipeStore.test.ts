import { beforeEach, describe, expect, test } from "vitest";
import type { PlannedIngredient } from "../../store/ingredientsSlice";
import type { PlannedRecipe } from "../../store/planningSlice";
import { useRecipeStore } from "../../store/useRecipeStore";

const recipe: PlannedRecipe = {
  planningId: "planning-1",
  mealId: "42",
  name: "Salade test",
  consumptionDate: "2026-11-20",
};

const ingredients: PlannedIngredient[] = [
  {
    id: "ingredient-1",
    planningId: "planning-1",
    recipeName: "Salade test",
    name: "Tomate",
    measure: "2 unités",
    consumptionDate: "2026-11-20",
  },
  {
    id: "ingredient-2",
    planningId: "planning-1",
    recipeName: "Salade test",
    name: "Basilic",
    measure: "1 bouquet",
    consumptionDate: "2026-11-20",
  },
];

describe("store de planification", () => {
  beforeEach(() => {
    useRecipeStore.setState({ plannedRecipes: [], ingredients: [] });
  });

  test("ajoute une recette et ses ingrédients dans la même opération", () => {
    useRecipeStore.getState().addPlanningWithIngredients(recipe, ingredients);

    const state = useRecipeStore.getState();
    expect(state.plannedRecipes).toEqual([recipe]);
    expect(state.ingredients).toEqual(ingredients);
  });

  test("déplace ensemble la recette et ses ingrédients", () => {
    useRecipeStore.getState().addPlanningWithIngredients(recipe, ingredients);
    useRecipeStore
      .getState()
      .movePlannedRecipe(recipe.planningId, "2026-11-23");

    const state = useRecipeStore.getState();
    expect(state.plannedRecipes[0].consumptionDate).toBe("2026-11-23");
    expect(state.ingredients).toHaveLength(2);
    expect(
      state.ingredients.every(
        (ingredient) => ingredient.consumptionDate === "2026-11-23",
      ),
    ).toBe(true);
  });

  test("supprime une planification et uniquement ses ingrédients liés", () => {
    const unrelatedIngredient: PlannedIngredient = {
      ...ingredients[0],
      id: "ingredient-3",
      planningId: "planning-2",
      recipeName: "Autre recette",
    };
    useRecipeStore
      .getState()
      .addPlanningWithIngredients(recipe, [...ingredients, unrelatedIngredient]);

    useRecipeStore.getState().removePlannedRecipe(recipe.planningId);

    const state = useRecipeStore.getState();
    expect(state.plannedRecipes).toEqual([]);
    expect(state.ingredients).toEqual([unrelatedIngredient]);
  });

  test("modifie puis supprime un ingrédient isolé", () => {
    useRecipeStore.getState().addIngredients(ingredients);
    useRecipeStore.getState().updateIngredient("ingredient-1", {
      measure: "4 unités",
      consumptionDate: "2026-11-22",
    });

    expect(useRecipeStore.getState().ingredients[0]).toMatchObject({
      measure: "4 unités",
      consumptionDate: "2026-11-22",
    });

    useRecipeStore.getState().removeIngredient("ingredient-1");
    expect(useRecipeStore.getState().ingredients).toEqual([ingredients[1]]);
  });
});
