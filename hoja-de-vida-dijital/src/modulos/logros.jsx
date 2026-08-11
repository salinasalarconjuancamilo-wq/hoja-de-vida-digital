import '../App.css'
import { Link } from 'react-router-dom'
// 👇 CAMBIA AQUÍ EL NOMBRE SEGÚN LO QUE TENGAS EN TU CARPETA
import logoSENA from '../assets/sena.png'  // ← prueba sin la "p"
import logoBachiller from '../assets/escudo.jpg'

function Logros() {
  return (
    <div className="pagina-completa">
      <header className="app-header">
        <h2>Juan Camilo Salinas Alarcón | Logros y Formación</h2>
      </header>

      <main className="contenido-pagina">
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2rem'}}>
          
          {/* Tarjeta 1 - Bachiller Académico */}
          <div style={{padding:'1.2rem', background:'#e0e9f2', borderRadius:'8px'}}>
            <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
              <img src={logoBachiller} alt="Logo Institución" style={{width:'50px', height:'50px', objectFit:'contain'}} />
              <div>
                <p style={{fontWeight:'bold', margin:0}}>Bachiller Académico con Énfasis en Administración de Empresas</p>
                <p style={{margin:0, fontSize:'0.9rem'}}>Institución Educativa</p>
                <p style={{margin:0, fontSize:'0.9rem'}}>Año de graduación: 2024</p>
              </div>
            </div>
          </div>

          {/* Tarjeta 2 - Técnico en Sistemas - SENA */}
          <div style={{padding:'1.2rem', background:'#e0e9f2', borderRadius:'8px'}}>
            <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
              <img src={logoSENA} alt="Logo SENA" style={{width:'50px', height:'50px', objectFit:'contain'}} />
              <div>
                <p style={{fontWeight:'bold', margin:0}}>Técnico en Sistemas</p>
                <p style={{margin:0, fontSize:'0.9rem'}}>Servicio Nacional de Aprendizaje - SENA</p>
                <p style={{margin:0, fontSize:'0.9rem'}}>Año de graduación: 2024</p>
              </div>
            </div>
          </div>

          {/* Tarjeta 3 - Tecnólogo ADSO - SENA */}
          <div style={{padding:'1.2rem', background:'#e0e9f2', borderRadius:'8px'}}>
            <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
              <img src={logoSENA} alt="Logo SENA" style={{width:'50px', height:'50px', objectFit:'contain'}} />
              <div>
                <p style={{fontWeight:'bold', margin:0}}>Tecnólogo en Análisis y Desarrollo de Software (ADSO)</p>
                <p style={{margin:0, fontSize:'0.9rem'}}>Servicio Nacional de Aprendizaje - SENA</p>
                <p style={{margin:0, fontSize:'0.9rem'}}>Estado: En curso</p>
              </div>
            </div>
          </div>

          {/* Tarjeta 4 - Complementaria - SENA */}
          <div style={{padding:'1.2rem', background:'#e0e9f2', borderRadius:'8px'}}>
            <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
              <img src={logoSENA} alt="Logo SENA" style={{width:'50px', height:'50px', objectFit:'contain'}} />
              <div>
                <p style={{fontWeight:'bold', margin:0}}>Complementaria en Habilidades Cognitivas en Matemáticas</p>
                <p style={{margin:0, fontSize:'0.9rem'}}>Servicio Nacional de Aprendizaje - SENA</p>
                <p style={{margin:0, fontSize:'0.9rem'}}>Octubre de 2023</p>
              </div>
            </div>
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

export default Logros