const mealDetail = {
  idMeal: "42",
  strMeal: "Salade méditerranéenne",
  strMealThumb: "https://example.test/salade.jpg",
  strCategory: "Vegetarian",
  strArea: "French",
  strInstructions: "Découper les légumes.\nMélanger et servir.",
  strIngredient1: "Tomate",
  strMeasure1: "2 unités",
  strIngredient2: "Basilic",
  strMeasure2: "1 bouquet",
};

function todayAsDateInputValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

describe("Planification d'une recette", () => {
  it("ajoute la recette au planning et ses ingrédients aux courses", () => {
    cy.intercept("GET", "**/lookup.php?i=42", {
      body: { meals: [mealDetail] },
    }).as("mealDetail");

    const consumptionDate = todayAsDateInputValue();

    cy.visit("/recette/42", {
      onBeforeLoad(window) {
        window.localStorage.clear();
      },
    });
    cy.wait("@mealDetail");
    cy.contains("h1", mealDetail.strMeal).should("be.visible");

    cy.contains("button", "Ajouter au planning").click();
    cy.get("dialog[open]").should("be.visible");
    cy.get('dialog input[type="date"]').type(consumptionDate);
    cy.get('dialog button[type="submit"]').click();
    cy.wait("@mealDetail");
    cy.get("dialog[open]").should("not.exist");

    cy.contains("a", "Mes courses").click();
    cy.contains("h1", "Ma liste de courses").should("be.visible");
    cy.contains(".shopping-item", "Tomate").should("contain", "2 unités");
    cy.contains(".shopping-item", "Basilic").should("be.visible");

    cy.contains("a", "Planning").click();
    cy.get(".planning-calendar").should("contain.text", mealDetail.strMeal);
  });
});
