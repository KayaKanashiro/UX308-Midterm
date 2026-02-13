import { coins } from "../src/Coins.js";

describe("testing coin value", function () {
    it("returns a value of 0", function () {
        expect(coins(0, 0, 0, 0, 0)).toBe(0);
    });

    it("returns value of mixed coins", function () {
        expect(coins(1, 1, 1, 1, 1)).toBe(3.4);
    });
    it("returns value of toonies", function (){
        expect(coins(0,0,0,0,2)).toBe(4);
    })

});
