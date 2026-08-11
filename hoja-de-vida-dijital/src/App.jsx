import './App.css'
import { Link } from 'react-router-dom'

function App() {
  return (
    <div className="pagina-completa">
      <header className="app-header">
        <h2>Juan Camilo Salinas Alarcón | GitHub: salinasalarconjuancamilo-wq</h2>
      </header>

      <main className="contenido-inicio">
        <div className="texto-izquierda">
          <h1>HOJA DE VIDA DIGITAL</h1>
          <p className="subtitulo">Mockup de página web personal</p>

          <div className="grupo-botones">
            <Link to="/perfil" className="boton-seccion">Perfil Profesional</Link>
            <Link to="/logros" className="boton-seccion">Logros Académicos</Link>
            <Link to="/experiencia" className="boton-seccion">Experiencia Laboral</Link>
            <Link to="/habilidades" className="boton-seccion">Habilidades</Link>
          </div>
        </div>

        <div className="lado-derecho">
          <div className="caja-foto">
           <img src="../src/assets/img_1.jpeg" alt="Juan Camilo Salinas Alarcón" className="foto-perfil" />
          </div>
          <Link to="/contacto" className="boton-seccion boton-contacto">Contacto</Link>
        </div>
      </main>

      <footer className="app-footer">
        <p>Teléfono: 3028039425 | Email: salinasalarconjuancamilo@gmail.com</p>
      </footer>
    </div>
  )
}

export default App