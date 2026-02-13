import { gymMembership } from "../src/gymMembership.js";

describe("testing gymMembership", function () {

  it("1 friend means 5% discount", function () {
    expect(gymMembership(100, 1)).toBe(95);
  });

  it("2 friends means 10% discount", function () {
    expect(gymMembership(100, 2)).toBe(90);
  });

  it("3 friends means 15% discount", function () {
    expect(gymMembership(100, 3)).toBe(85);
  });

  it("4 friends means 15% discount", function () {
    expect(gymMembership(100, 4)).toBe(85);
  });

});
