const mealsByCategory: Record<string, object[]> = {
  Pasta: [
    {
      idMeal: "1",
      strMeal: "Pâtes fraîches",
      strMealThumb: "https://example.test/pates.jpg",
    },
  ],
  Seafood: [
    {
      idMeal: "2",
      strMeal: "Poisson grillé",
      strMealThumb: "https://example.test/poisson.jpg",
    },
  ],
  Dessert: [
    {
      idMeal: "3",
      strMeal: "Tarte aux pommes",
      strMealThumb: "https://example.test/tarte.jpg",
    },
    {
      idMeal: "4",
      strMeal: "Mousse au chocolat",
      strMealThumb: "https://example.test/mousse.jpg",
    },
  ],
};

describe("Catégories de recettes", () => {
  it("filtre les recettes depuis la barre latérale", () => {
    cy.intercept("GET", "**/filter.php*", (request) => {
      const category = new URL(request.url).searchParams.get("c") ?? "";
      request.reply({ body: { meals: mealsByCategory[category] ?? [] } });
    }).as("categoryMeals");

    cy.visit("/");
    cy.wait("@categoryMeals");
    cy.wait("@categoryMeals");
    cy.wait("@categoryMeals");

    cy.contains("button", "Desserts").click();
    cy.wait("@categoryMeals")
      .its("request.url")
      .should("include", "c=Dessert");

    cy.contains("button", "Desserts").should(
      "have.attr",
      "aria-pressed",
      "true",
    );
    cy.contains("h2", "Desserts").should("be.visible");
    cy.get(".recipe-card").should("have.length", 2);
    cy.contains(".recipe-card", "Mousse au chocolat").should("be.visible");
  });
});
