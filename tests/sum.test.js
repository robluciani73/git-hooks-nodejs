const sum = require("../src/sum");

it("should return correct sum", () => {
  // sum two numbers
  const result = sum(2, 5);
  expect(result).toBe(7);
});
