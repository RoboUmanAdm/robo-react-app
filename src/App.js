import Header from "./Header";
import Footer from "./Footer";
import TestQuestion from "./TestQuestion";

function App() {
  return (
    <div className="app">
      <Header/>
      <main className="flex flex-col justify-center items-center">
        <TestQuestion
          questionId={1}
          questionText="How much 12 greater than 2?"
          answers={["2","3","10","8"]}
        />
        <TestQuestion
          questionId={2}
          questionText="How much 12 greater than 2?"
          answers={["2","3","10","8"]}
        />
      </main>
      <Footer/>
    </div>
  );
}

export default App;
