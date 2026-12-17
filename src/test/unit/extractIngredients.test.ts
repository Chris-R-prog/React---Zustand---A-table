import { describe, expect, test } from "vitest";
import { extractIngredients } from "../../utils/extractIngredients";
import type { MealDetail } from "../../types/meal";

const meal = {
  idMeal: "42",
  strMeal: "Salade test",
  strMealThumb: "salade.jpg",
  strCategory: "Vegetarian",
  strArea: "French",
  strInstructions: "Mélanger.",
  strIngredient1: "  Tomate  ",
  strMeasure1: " 2 unités ",
  strIngredient2: "",
  strMeasure2: "une pincée",
  strIngredient3: " Basilic ",
  strMeasure3: null,
} satisfies MealDetail;

describe("extractIngredients", () => {
  test("nettoie et conserve uniquement les ingrédients renseignés", () => {
    expect(extractIngredients(meal)).toEqual([
      { name: "Tomate", measure: "2 unités" },
      { name: "Basilic", measure: "" },
    ]);
  });
});
