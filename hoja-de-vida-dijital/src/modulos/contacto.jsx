import '../App.css'
import { Link } from 'react-router-dom'
import { useState } from 'react'

function Contacto() {
  // Estado para los datos del formulario
  const [formulario, setFormulario] = useState({
    nombre: '',
    correo: '',
    servicios: '',
    info_request: ''
  });

  // Manejar cambios en los campos
  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  // Enviar datos al backend
  const enviarFormulario = async (e) => {
    e.preventDefault();
    
    try {
      const respuesta = await fetch('http://localhost:5000/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formulario)
      });

      const datos = await respuesta.json();
      alert(datos.mensaje);
      
      // Limpiar formulario
      setFormulario({ nombre: '', correo: '', servicios: '', info_request: '' });
    } catch (error) {
      console.error('Error:', error);
      alert('❌ Error al enviar el formulario');
    }
  };

  return (
    <div className="pagina-completa">
      <header className="app-header">
        <h2>Juan Camilo Salinas Alarcón | GitHub: salinasalarconjuancamilo-wq</h2>
        <p>Encabezado igual para todas</p>
      </header>

      <main className="contenido-pagina">
        <h2 style={{marginBottom:'1.5rem'}}>Formulario para saber qué piensa de su hoja de vida</h2>

        <form onSubmit={enviarFormulario} style={{display:'flex', flexDirection:'column', gap:'1.2rem', maxWidth:'800px'}}>
          <div>
            <label style={{display:'block', marginBottom:'0.5rem'}}>Nombre</label>
            <input 
              type="text" 
              name="nombre" 
              value={formulario.nombre}
              onChange={manejarCambio}
              style={{width:'100%', padding:'0.7rem', border:'1px solid #ddd', borderRadius:'4px'}} 
              required 
            />
          </div>

          <div>
            <label style={{display:'block', marginBottom:'0.5rem'}}>Correo electrónico</label>
            <input 
              type="email" 
              name="correo" 
              value={formulario.correo}
              onChange={manejarCambio}
              style={{width:'100%', padding:'0.7rem', border:'1px solid #ddd', borderRadius:'4px'}} 
              required 
            />
          </div>

          <div style={{display:'flex', gap:'2rem', alignItems:'center', flexWrap:'wrap'}}>
            <div>
              <label style={{display:'block', marginBottom:'0.5rem'}}>Requiere de mis servicios de desarrollador</label>
              <div style={{display:'flex', gap:'1.5rem'}}>
                <label>
                  <input 
                    type="radio" 
                    name="servicios" 
                    value="si" 
                    checked={formulario.servicios === 'si'}
                    onChange={manejarCambio}
                  /> Sí
                </label>
                <label>
                  <input 
                    type="radio" 
                    name="servicios" 
                    value="no" 
                    checked={formulario.servicios === 'no'}
                    onChange={manejarCambio}
                  /> No
                </label>
              </div>
            </div>

            <div style={{flex:1, minWidth:'280px'}}>
              <label style={{display:'block', marginBottom:'0.5rem'}}>Cuéntame la necesidad</label>
              <textarea 
                name="info_request" 
                value={formulario.info_request}
                onChange={manejarCambio}
                rows="3" 
                style={{width:'100%', padding:'0.7rem', border:'1px solid #ddd', borderRadius:'4px'}}
              ></textarea>
            </div>
          </div>

          <button type="submit" className="boton-seccion" style={{alignSelf:'flex-start', marginTop:'1rem'}}>Enviar</button>
        </form>

        <Link to="/" className="boton-seccion boton-volver">Inicio</Link>
      </main>

      <footer className="app-footer">
        <p>Teléfono: 3028039425 | Email: salinasalarconjuancamilo@gmail.com</p>
      </footer>
    </div>
  )
}

export default Contacto
