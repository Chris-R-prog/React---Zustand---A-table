import { http, HttpResponse } from "msw/http";

export const handlers = [
  // Simulation d'une recherche par catégorie.
  http.get("*/filter.php", ({ request }) => {
    const category = new URL(request.url).searchParams.get("c");

    if (category !== "Pasta") {
      return HttpResponse.json({ meals: null });
    }

    return HttpResponse.json({
      meals: [
        {
          idMeal: "1",
          strMeal: "Spaghetti",
          strMealThumb: "spaghetti.jpg",
        },
        {
          idMeal: "2",
          strMeal: "Lasagnes",
          strMealThumb: "lasagnes.jpg",
        },
      ],
    });
  }),

  // Simulation d'une recherche avec ou sans résultat.
  http.get("*/search.php", ({ request }) => {
    const query = new URL(request.url).searchParams.get("s");

    if (query === "chicken") {
      return HttpResponse.json({
        meals: [
          {
            idMeal: "3",
            strMeal: "Poulet rôti",
            strMealThumb: "poulet.jpg",
          },
        ],
      });
    }

    return HttpResponse.json({
      meals: null,
    });
  }),
];
