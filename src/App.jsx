import "./output.css";
import TailwindTypography from "./components/TailwindTypography";
import TailwindLayout from "./components/LayoutandStructure";
import TailwindInteractivity from "./components/Interactivity";
import AntdButtons from "./components/AntDesign/AntdButtons";
import AntdInputs from "./components/AntDesign/AntdInputs";
import AntdHeader from "./components/AntPractice/AntdHeader";
import HeroAntd from "./components/AntPractice/HeroAntd";
import CardAntd from "./components/AntPractice/CardAntd";
import AntdFooter from "./components/AntPractice/AntdFooter";
function App() {
  return (
    <div>
      {/* <div className="max-w-4xl xl:max-w-5xl mx-auto space-y-8 px-4">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden divide-y divide-gray-100"> */}
      {/* 
          <TailwindTypography/>
          <TailwindLayout/>
          <TailwindInteractivity/>
          <AntdButtons/>
          <AntdInputs/>*/}
      <AntdHeader />
      <HeroAntd />
      <CardAntd />
      <AntdFooter />
    </div>
  );
}

export default App;
