import reactEssen from "./assets/react-essentials-.jpeg";
import TabButton from "./components/TabButton";

import "./App.css";

function App() {
  return (
    <>
      <header>
        <div className="w-96 h-64 overflow-hidden rounded-lg">
          <img
            src={reactEssen}
            className=" h-full object-cover"
            width="100%"
            alt="React logo"
          />
        </div>
      </header>
      <TabButton>Component</TabButton>
    </>
  );
}

export default App;
