import '../App.css'
import { Link } from 'react-router-dom'

function Habilidades() {
  return (
    <div className="pagina-completa">
      <header className="app-header">
        <h2>Juan Camilo Salinas Alarcón | Habilidades</h2>
      </header>

      <main className="contenido-pagina">
        <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'2rem'}}>
          
          {/* Habilidad 1 */}
          <div style={{padding:'1.2rem', background:'#e8f5e9', borderRadius:'8px'}}>
            <h3>🖥️ Programación</h3>
            <p>Conocimientos en programación estructurada y orientada a objetos. Manejo de lógica de programación, estructuras de control, funciones y buenas prácticas de codificación.</p>
          </div>

          {/* Habilidad 2 */}
          <div style={{padding:'1.2rem', background:'#e3f2fd', borderRadius:'8px'}}>
            <h3>🌐 Desarrollo Web</h3>
            <p>Creación de interfaces y páginas web utilizando HTML, CSS y JavaScript. Desarrollo de componentes, navegación y diseño responsivo con React.</p>
          </div>

          {/* Habilidad 3 */}
          <div style={{padding:'1.2rem', background:'#fff3e0', borderRadius:'8px'}}>
            <h3>🗄️ Bases de Datos</h3>
            <p>Gestión y organización de información. Conocimiento en consultas, almacenamiento de datos y manejo de bases de datos relacionales.</p>
          </div>

          {/* Habilidad 4 */}
          <div style={{padding:'1.2rem', background:'#f3e5f5', borderRadius:'8px'}}>
            <h3>✅ Calidad y Control de Versiones</h3>
            <p>Aplicación de estándares internacionales ISO/IEC 25000 para garantizar calidad. Uso de Git para control de versiones y trabajo ordenado en proyectos.</p>
          </div>

        </div>

        <Link to="/" className="boton-seccion boton-volver" style={{marginTop:'2rem', display:'inline-block'}}>Inicio</Link>
      </main>

      <footer className="app-footer">
        <p>Teléfono: 3028039425 | Email: salinasalarcconjuancamilo@gmail.com</p>
      </footer>
    </div>
  )
}

export default Habilidades