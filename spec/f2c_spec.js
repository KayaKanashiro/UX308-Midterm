import { f2c } from "../src/f2c.js";

describe("testing fahrenheit to celsius", function () {
    it("converts boiling temp to celsius", function () {
        expect(f2c(212)).toBe(100);
    });

    it("converts freezing fahrenheit temp to celsius", function () {
        expect(f2c(32)).toBe(0);
    });
    it("converts room temp fahrenheit to celsius", function (){
        expect(f2c(70)).toBeCloseTo(21);
    });
});
