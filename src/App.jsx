import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';



import Home from './pages/Home/Home';
import Galeria from './pages/Galeria/Galeria';
import TemasCursos from './pages/TemasCursos/TemasCursos';
import Certificado from './pages/Certificado/Certificado';
import LoginCurso from './pages/LoginCurso.jsx/LoginCurso';
import SelecaoCursos from './pages/SelecaoCursos.jsx/SelecaoCursos';
import Curso from './pages/Curso/Curso';



function App() {


  return (
    <>
  <Router>
        <Routes>
          <Route path="/" exact element={<Home />} />
          <Route path="/TemaCursos" exact element={<TemasCursos />} />
          <Route path="/galeria" exact element={<Galeria />} />
            <Route path="/login" exact element={<LoginCurso />} />
              <Route path="/selecaocursos" exact element={<SelecaoCursos />} />
        
           <Route path="/areadoaluno" exact element={<Curso />} />
            <Route path="/certificado" exact element={<Certificado />} />

        </Routes>

      </Router>
    </>
  )
}

export default App
