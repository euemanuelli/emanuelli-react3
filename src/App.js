import "./App.css";
import Apresentacao from "./components/Apresentacao.jsx";
import Objetivos from "./components/Objetivos.jsx";
import Tecnologias from "./components/Tecnologias.jsx"; 
import Titulo from "./components/Tituloo.jsx";

function App(){
  return (
    <div className="card">
      <Titulo />
      <Apresentacao />
      <Tecnologias />
      <Objetivos />
    </div>
  )
}

export default App;
