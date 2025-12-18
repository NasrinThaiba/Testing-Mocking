type GuessResult = "GUESS IS TOO BIG" | "GUESS IS TOO SMALL" | "GUESS IS RIGHT!" | "GUESS IS INVALID!"

export function EvaluateGuess(magicValue: number, guessInput: unknown ): GuessResult {

    const normalized = typeof guessInput === "string" ? Number(guessInput.trim()) : Number(guessInput)
    console.log(normalized);

    if(Number.isNaN(normalized)){
        return "GUESS IS INVALID!"
    }
    if(normalized > magicValue){
        return "GUESS IS TOO BIG"
    }
    if(normalized < magicValue){
        return "GUESS IS TOO SMALL"
    }
    return "GUESS IS RIGHT!"
}