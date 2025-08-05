export const add = (a, b) => {
  return a + b;
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
export const fetchData = async (url) => {
  await delay(1000);

  if (!url) {
    throw new Error("URL is required");
  }

  return { data: `Fetched data from ${url}` };
  // const response = await fetch(url);
  // if (!response.ok) {
  //   throw new Error('Network response was not ok');
  // }
  // return await response.json();
};

export const searchItems = async (query, filter = {}) => {
  await delay(1000);

  if (!query) {
    return [];
  }

  const mockData = [
    { id: 1, name: "Apple", price: 90 },
    { id: 2, name: "Apple Banana", price: 190 },
    { id: 3, name: "Carrot", price: 200 },
    { id: 4, name: "Broccoli", price: 50 },
  ];

  let result = mockData.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  if (filter.maxPrice) {
    result = result.filter((item) => item.price <= filter.maxPrice);
  }
  return result;
};
