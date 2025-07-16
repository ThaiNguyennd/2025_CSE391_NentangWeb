import ExOneComponent from "./components/bt1/ExOneComponent";
import ExTwoComponent from "./components/bt2/ExTwoComponent";
import ExThreeComponent from "./components/bt3/ExThreeComponent";

function App() {
  return (
    <div className="bg-white w-full h-full">
      <div className="mt-10 px-20">
        <ExOneComponent></ExOneComponent>
        <div className=" mt-10 mb-32">
          <ExTwoComponent></ExTwoComponent>
        </div>
        <ExThreeComponent></ExThreeComponent>
      </div>
    </div>
  );
}

export default App;
