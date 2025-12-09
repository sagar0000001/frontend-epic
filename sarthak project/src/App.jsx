import Card from "./Components/Card";
import Navbar from "./Components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <div id="customer">
        <h1>Customer 1</h1>
        <h2>Pankaj</h2>
        <h2>Age 22</h2>
      </div>

      <Card></Card>

      <div id="product"></div>
    </>
  );
}

export default App;
