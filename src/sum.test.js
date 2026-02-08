import sum from "./sum";

test("test sum function positive scenerio",()=>{
    expect(sum(10,5)).toBe(15);
})

test("test sum function negative scenerio",()=>{
    expect(sum(10,5)).not.toBe(17);
})
