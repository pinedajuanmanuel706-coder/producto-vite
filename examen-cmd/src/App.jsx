import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Card from "./components/Card";
import "./App.css";

function App() {
  return (
    <div className="container">
      <Sidebar />

      <div className="right">
        <Header />

        <div className="cards">
          <Card />
          <Card />
          <Card />
        </div>
      </div>
    </div>
  );
}

export default App;