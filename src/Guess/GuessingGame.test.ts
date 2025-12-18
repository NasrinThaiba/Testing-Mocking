import { GuessingGame } from "./GuessingGame";

describe("Guessing GAME", () => {
    let promptSpy : jest.SpyInstance;
    let alertSpy : jest.SpyInstance;

    beforeEach(()=> {
        promptSpy = jest.spyOn(window, "prompt");
        alertSpy = jest.spyOn(window, "alert")
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("alert at too big", () => {
        promptSpy.mockReturnValue("30");
        GuessingGame();
        expect(alertSpy).toHaveBeenCalledWith("GUESS IS TOO BIG")
    })
    test("alert at too small", () => {
        promptSpy.mockReturnValue("10");
        GuessingGame();
        expect(alertSpy).toHaveBeenCalledWith("GUESS IS TOO SMALL")
    })
    test("alert at Correct value", () => {
        promptSpy.mockReturnValue("22");
        GuessingGame();
        expect(alertSpy).toHaveBeenCalledWith("GUESS IS RIGHT!")
    })
    test("alert at invalid value", () => {
        promptSpy.mockReturnValue("nasrin");
        GuessingGame();
        expect(alertSpy).toHaveBeenCalledWith("GUESS IS INVALID!")
    })
})