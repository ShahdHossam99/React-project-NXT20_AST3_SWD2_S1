import "./App.css";
import TheFooter from "./components/TheFooter/TheFooter";
import TheHeader from "./components/TheHeader/TheHeader";

function App() {
  return (
    <div>
      <TheHeader></TheHeader>
      <h1>Hello React</h1>
      {/*<TheFooter></TheFooter>*/}
      <TheFooter/>
    </div>
  );
}

export default App;