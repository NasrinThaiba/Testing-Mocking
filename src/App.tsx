import { GuessingGame } from "./Guess/GuessingGame"
import "./App.css"
function App() {
  
  return (
    <div className="app">
      <h3>Guessing Game!</h3>
      <button onClick={GuessingGame}>
        Start Game
      </button>
    </div>
  )
}

export default App
