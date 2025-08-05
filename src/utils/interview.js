const shoppingCar = {
  items: [
    {
      product: "book",
      price: 500,
      quantity: 3,
    },
    {
      product: "pen",
      price: 30,
      quantity: 3,
    },
    {
      product: "pencil",
      price: 30,
      quantity: 1,
    },
  ],
  transportation: 80,
};

export const calculateTotalPrice = (shoppingCar) => {
  let price = 0;
  let totalAmount = 0;

  shoppingCar.items.forEach((item) => {
    price += item.price * item.quantity;
    totalAmount += item.quantity;
  });

  // If price is above 5000 * 0.8
  // If totalAmount is 3 or more, return the price without discount
  // Otherwise, return the total price plus transportation cost
  if (price >= 5000) {
    price = Math.floor(price * 0.8);
  } else if (totalAmount >= 3) {
    return price;
  } else if (price >= 4000) {
    price = Math.floor(price * 0.9);
  }
  return price + shoppingCar.transportation;
};
