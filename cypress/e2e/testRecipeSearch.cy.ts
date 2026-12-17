const featuredMeals: Record<string, object[]> = {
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
  ],
};

function interceptFeaturedMeals() {
  cy.intercept("GET", "**/filter.php*", (request) => {
    const category = new URL(request.url).searchParams.get("c") ?? "";
    request.reply({ body: { meals: featuredMeals[category] ?? [] } });
  }).as("featuredMeals");
}

describe("Recherche de recettes", () => {
  beforeEach(() => {
    interceptFeaturedMeals();
  });

  it("affiche la sélection d'accueil", () => {
    cy.visit("/");
    cy.wait("@featuredMeals");
    cy.wait("@featuredMeals");
    cy.wait("@featuredMeals");

    cy.contains("h1", "Qu'est-ce qu'on cuisine aujourd'hui ?").should(
      "be.visible",
    );
    cy.get(".recipe-card").should("have.length", 3);
    cy.contains(".recipe-card", "Pâtes fraîches").should("be.visible");
    cy.contains(".recipe-card", "Poisson grillé").should("be.visible");
    cy.contains(".recipe-card", "Tarte aux pommes").should("be.visible");
  });

  it("recherche un plat et affiche le résultat renvoyé par l'API", () => {
    cy.intercept("GET", "**/search.php*", (request) => {
      const query = new URL(request.url).searchParams.get("s");
      request.reply({
        body: {
          meals:
            query === "chicken"
              ? [
                  {
                    idMeal: "10",
                    strMeal: "Chicken curry",
                    strMealThumb: "https://example.test/chicken.jpg",
                  },
                ]
              : null,
        },
      });
    }).as("searchMeals");

    cy.visit("/");
    cy.get('input[aria-label="Rechercher une recette"]').type("chicken");
    cy.get("form.recipe-search").submit();
    cy.wait("@searchMeals")
      .its("request.url")
      .should("include", "s=chicken");

    cy.contains("h2", "Résultats pour « chicken »").should("be.visible");
    cy.contains(".recipe-card", "Chicken curry").should("be.visible");
    cy.get(".recipe-card").should("have.length", 1);
  });
});
