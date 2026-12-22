import './About.css'

const skillGroups = [
  {
    title: 'Sólidas',
    items: [
      'HTML5 semántico',
      'CSS3',
      'Flexbox',
      'Grid',
      'Diseño responsive',
      'JavaScript (DOM)',
    ],
  },
  { title: 'En aprendizaje', items: ['React + Vite', 'Git y GitHub', 'Figma'] },
  { title: 'Herramientas', items: ['VS Code', 'Netlify', 'Chrome DevTools'] },
]

const courses = [
  'Diseño de Interfaces',
  'Bases de Datos (SQL/PostgreSQL)',
  'Gestión de Proyectos',
]

function About() {
  return (
    <>
      <section className="section about" id="about">
        <div className="section-heading">
          <p className="eyebrow">SOBRE MÍ</p>
          <h2>Un poco sobre mí</h2>
        </div>
        <p className="about__text">
          Estudiante de tercer semestre en la EPN, Quito. Me interesa el diseño
          de interfaces y el desarrollo web frontend. Disfruto convertir un
          boceto en una página funcional y trabajar en equipo.
        </p>
      </section>

      <section className="section" id="expertice">
        <div className="section-heading">
          <p className="eyebrow">HABILIDADES</p>
          <h2>Lo que sé hacer</h2>
        </div>
        <div className="about__skills">
          {skillGroups.map((group) => (
            <div className="card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="chips">
                {group.items.map((item) => (
                  <span className="chip" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="formacion">
        <div className="section-heading">
          <p className="eyebrow">FORMACIÓN</p>
          <h2>Dónde estudio</h2>
        </div>
        <div className="about__education">
          <div className="card">
            <h3>Escuela Politécnica Nacional</h3>
            <p className="about__degree">Desarrollo de Software</p>
            <p className="about__period">2026 – actualidad</p>
          </div>
          <div className="card">
            <h3>Cursos destacados</h3>
            <div className="chips">
              {courses.map((course) => (
                <span className="chip" key={course}>{course}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
