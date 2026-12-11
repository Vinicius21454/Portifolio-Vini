import Home from "../src/Screen/Home";
import { LanguageProvider } from "../src/Context/LanguageContext";

function App() {
  return (
    <LanguageProvider>
      <div className="App">
        <Home />
      </div>
    </LanguageProvider>
  );
}

export default App;
