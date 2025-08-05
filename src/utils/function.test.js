import { add, searchItems, fetchData } from "./function";
import { calculateTotalPrice } from "./interview";

describe("Utils", () => {
  test("add", () => {
    const result = add(2, 3);
    expect(result).toBe(5);
  });

  test("search item", async () => {
    const result = await searchItems("apple");
    expect(result).toEqual([
      { id: 1, name: "Apple", price: 90 },
      { id: 2, name: "Apple Banana", price: 190 },
    ]);
  });

  test("returns empty array for empty query", async () => {
    const result = await searchItems("");
    expect(result).toEqual([]);
  });

  test("filters results by price", async () => {
    const result = await searchItems("apple", { maxPrice: 100 });
    expect(result).toEqual([{ id: 1, name: "Apple", price: 90 }]);
  });
});

describe("fetchData", () => {
  test("fetchData", async () => {
    const url = "http://example.com";
    const result = await fetchData(url);
    expect(result).toEqual({
      data: `Fetched data from ${url}`,
    });
  });

  test("fetchData with missing URL", async () => {
    await expect(fetchData()).rejects.toThrow("URL is required");
  });
});

//----

describe("calculateTotalPrice: cloud latitude interview", () => {
  test("calculateTotalPrice below 5000, and quantity below 3", () => {
    const shoppingCar = {
      items: [
        {
          product: "book",
          price: 500,
          quantity: 2,
        },
      ],
      transportation: 80,
    };
    const result = calculateTotalPrice(shoppingCar);
    expect(result).toBe(1080);
  });

  test("calculateTotalPrice above 5000, and quantity above 3", () => {
    const shoppingCar = {
      items: [
        {
          product: "book",
          price: 500,
          quantity: 10,
        },
        {
          product: "pen",
          price: 30,
          quantity: 10,
        },
      ],
      transportation: 80,
    };
    const result = calculateTotalPrice(shoppingCar);
    expect(result).toBe(4320);
  });

  test("calculateTotalPrice with number point", () => {
    const shoppingCar = {
      items: [
        {
          product: "book",
          price: 500,
          quantity: 10,
        },
        {
          product: "pen",
          price: 3,
          quantity: 1,
        },
      ],
      transportation: 80,
    };
    const result = calculateTotalPrice(shoppingCar);
    expect(result).toBe(4082);
  });

  test("calculateTotalPrice below 5000, and quantity above 3", () => {
    const shoppingCar = {
      items: [
        {
          product: "book",
          price: 500,
          quantity: 2,
        },
        {
          product: "pen",
          price: 30,
          quantity: 10,
        },
      ],
      transportation: 80,
    };
    const result = calculateTotalPrice(shoppingCar);
    expect(result).toBe(1300);
  });
});
