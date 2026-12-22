import './Project.css'

const projects = [
  {
    title: 'Café Quiteño',
    tech: 'HTML · CSS (Grid)',
    description:
      'Sitio de una cafetería con menú, galería y formulario de contacto. Reto: que el menú se viera bien en móvil.',
    tag: 'Sitio web',
    from: '#1e3a8a',
    to: '#3b82f6',
  },
  {
    title: 'Lista de tareas',
    tech: 'HTML · CSS · JavaScript',
    description:
      'App para agregar, completar y borrar tareas, guardadas en localStorage.',
    tag: 'App con JavaScript',
    from: '#0f766e',
    to: '#38bdf8',
  },
  {
    title: 'Landing de eventos EPN',
    tech: 'HTML · CSS · JavaScript',
    description:
      'Página de un evento estudiantil con cuenta regresiva en JS y animaciones CSS.',
    tag: 'Landing page',
    from: '#4c1d95',
    to: '#3b82f6',
  },
  {
    title: 'Interfaz con React',
    tech: 'React · Vite · Netlify',
    description:
      'Trabajo grupal: proyecto con 4 componentes, estilos en React y despliegue en Netlify.',
    tag: 'Trabajo grupal',
    from: '#1e40af',
    to: '#22d3ee',
  },
]

function Project() {
  return (
    <section className="section project" id="project">
      <div className="section-heading">
        <p className="eyebrow">PROYECTOS</p>
        <h2>Trabajos recientes</h2>
      </div>

      <div className="proyects__grid">
        {projects.map((project) => (
          <article className="proyect-card" key={project.title}>
            <div
              className="proyect-card__preview"
              style={{
                backgroundImage: `linear-gradient(158deg, ${project.from} 0%, ${project.to} 71%)`,
              }}
            >
              <span>{project.tag}</span>
            </div>
            <div className="proyect-card__body">
              <h3>{project.title}</h3>
              <p className="proyect-card__tech">{project.tech}</p>
              <p className="proyect-card__desc">{project.description}</p>
              <a className="proyect-card__link" href="#project">
                Ver proyecto →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Project
