import { EvaluateGuess } from "./EvaluateGuess";

export function GuessingGame() : void {
    const magicValue = 22;
    const guess = prompt("Guess a value between 1 to 100!")
    const message = EvaluateGuess(magicValue, guess);
    alert(message);
}