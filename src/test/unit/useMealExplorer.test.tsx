import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { useMealExplorer } from "../../hooks/useMealExplorer";

const randomMealMocks = vi.hoisted(() => ({
  surprise: vi.fn(),
  reset: vi.fn(),
}));

vi.mock("../../hooks/useMeals", () => ({
  useMeals: () => ({ meals: [], status: "success" as const }),
}));

vi.mock("../../hooks/useRandomMeal", () => ({
  useRandomMeal: () => ({
    status: "idle" as const,
    surprise: randomMealMocks.surprise,
    reset: randomMealMocks.reset,
  }),
}));

describe("useMealExplorer", () => {
  beforeEach(() => vi.clearAllMocks());

  test("convertit un alias français en catégorie API", () => {
    const { result } = renderHook(() => useMealExplorer());

    act(() => result.current.search("  pâtes  "));

    expect(result.current.searchQuery).toBe("pâtes");
    expect(result.current.category).toBe("Pasta");
    expect(result.current.title).toBe("Pâtes");
    expect(randomMealMocks.reset).toHaveBeenCalledOnce();
  });

  test("conserve une recherche libre et construit son titre", () => {
    const { result } = renderHook(() => useMealExplorer());

    act(() => result.current.search("  ramen  "));

    expect(result.current.category).toBe("");
    expect(result.current.title).toBe("Résultats pour « ramen »");
  });

  test("déclenche la recette surprise sans changer de catégorie", () => {
    const { result } = renderHook(() => useMealExplorer());

    act(() => result.current.selectCategory("random"));

    expect(randomMealMocks.surprise).toHaveBeenCalledOnce();
    expect(result.current.category).toBe("");
  });
});
