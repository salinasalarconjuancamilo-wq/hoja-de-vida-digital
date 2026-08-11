import '../App.css'
import { Link } from 'react-router-dom'

function Perfil() {
  return (
    <div className="pagina-completa">
      <header className="app-header">
        <h2>Juan Camilo Salinas Alarcón | GitHub: salinasalarconjuancamilo-wq</h2>
      </header>

      <main className="contenido-pagina">
        <div style={{textAlign:'center', marginBottom:'2rem'}}>
          <div style={{width:'180px', height:'180px', borderRadius:'50%', overflow:'hidden', margin:'0 auto'}}>
           <div className="caja-foto">
           <img src="../src/assets/img_1.jpeg" alt="Juan Camilo Salinas Alarcón" className="foto-perfil" />
          </div></div>     
        </div>

        <p style={{lineHeight:'1.8', fontSize:'1.05rem'}}>
          Tecnólogo en Análisis y Desarrollo de Software con formación integral en el SENA. Cuento con conocimientos sólidos en programación estructurada y orientada a objetos, desarrollo de aplicaciones web, gestión de bases de datos, pruebas de calidad y control de versiones.
Me caracterizo por ser una persona responsable, con capacidad para trabajar en equipo, seguir buenas prácticas de codificación y aplicar estándares internacionales como la norma ISO/IEC 25000 para garantizar calidad en los proyectos. Busco aportar mis habilidades en soluciones tecnológicas funcionales, seguras y fáciles de mantener, siguiendo metodologías ágiles y tradicionales según las necesidades del proyecto.
        </p>

        <Link to="/" className="boton-seccion boton-volver">Inicio</Link>
      </main>

      <footer className="app-footer">
        <p>Teléfono: 3028039425 | Email: salinasalarconjuancamilo@gmail.com</p>
      </footer>
    </div>
  )
}

export default Perfil
