import { describe, it , expect } from "vitest";

import{
    restockProduct,
    sellProduct,
    isLowStock
} from "./inventory"

describe("inventory bussness logic", ()=>{
    it("increases stock after restocking", () =>{
        expect(restockProduct(20, 5)).toBe(25);
    });

    it("reduce stock after sale", ()=>{
        expect(sellProduct(20,3)).toBe(17);
    });

    it("pervents overselling", ()=>{
        expect(()=> sellProduct(5,10)).toThrow();
    });

    it("reject invalid quatuties ", ()=> {
        expect(()=> restockProduct(20,-1)).toThrow();
    });

    it("identify low stock", ()=>{
        expect(isLowStock(4)).toBe(true);
    });

    it("identify avalible stock", () => {
        expect(isLowStock(10)).toBe(false);
    });
});