import { EvaluateGuess } from "./EvaluateGuess";

describe("Guess a Number" , () => {
    test("Your guess a Big Number", () => {
        expect(EvaluateGuess(22, 45)).toBe("GUESS IS TOO BIG")
    })
    test("Your guess a Small Number", () => {
        expect(EvaluateGuess(22, 12)).toBe("GUESS IS TOO SMALL")
    })
    test("Your guess is Correct", () => {
        expect(EvaluateGuess(22, 22)).toBe("GUESS IS RIGHT!")
    })
    test("Your guess is invalid", () => {
        expect(EvaluateGuess(22, "abc")).toBe("GUESS IS INVALID!")
    })
})