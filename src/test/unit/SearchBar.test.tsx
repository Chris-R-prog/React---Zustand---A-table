import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import SearchBar from "../../components/recipes/SearchBar";

describe("SearchBar", () => {
  test("transmet la saisie au parent", () => {
    const onQueryChange = vi.fn();

    render(
      <SearchBar
        query=""
        onQueryChange={onQueryChange}
        onSearch={vi.fn()}
      />,
    );

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "chicken" },
    });

    expect(onQueryChange).toHaveBeenCalledWith("chicken");
  });

  test("nettoie le terme avant de lancer la recherche", () => {
    const onSearch = vi.fn();

    render(
      <SearchBar
        query="  chicken  "
        onQueryChange={vi.fn()}
        onSearch={onSearch}
      />,
    );

    fireEvent.submit(screen.getByRole("search"));

    expect(onSearch).toHaveBeenCalledWith("chicken");
  });

  test("efface la saisie et les résultats", () => {
    const onQueryChange = vi.fn();
    const onSearch = vi.fn();

    render(
      <SearchBar
        query="chicken"
        onQueryChange={onQueryChange}
        onSearch={onSearch}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Effacer la recherche" }));

    expect(onQueryChange).toHaveBeenCalledWith("");
    expect(onSearch).toHaveBeenCalledWith("");
  });
});
