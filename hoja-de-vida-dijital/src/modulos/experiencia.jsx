import '../App.css'
import { Link } from 'react-router-dom'
// Importamos los logos
import logoSENA from '../assets/sena.png'
import logoZoologico from '../assets/zoo.png'

function Experiencia() {
  return (
    <div className="pagina-completa">
      <header className="app-header">
        <h2>Juan Camilo Salinas Alarcón | Experiencia Laboral</h2>
      </header>

      <main className="contenido-pagina">
        <div style={{display:'flex', flexDirection:'column', gap:'2rem'}}>

          {/* Tarjeta de Experiencia */}
          <div style={{display:'flex', gap:'1.5rem', alignItems:'flex-start'}}>
            {/* Logo de la empresa */}
            <div style={{width:'120px', height:'120px', display:'flex', alignItems:'center', justifyContent:'center', background:'#fff3e0', borderRadius:'8px', padding:'0.5rem'}}>
              <img 
                src={logoZoologico} 
                alt="Logo Zoológico Santa Cruz" 
                style={{width:'100%', height:'100%', objectFit:'contain'}} 
              />
            </div>
            
            {/* Información del trabajo */}
            <div>
              <p><strong>Cargo desempeñado:</strong> Intérprete Ambiental </p>
              <p><strong>Empresa:</strong> Zoológico Santa Cruz</p>
              <p><strong>Ubicación:</strong> San Antonio del Tequendama</p>
              <p><strong>Periodo laboral:</strong> 01 de abril al 15 de julio de 2026</p>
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

export default Experiencia