import './Main.css'

export function Main() {
  return (
    <main className="main" id="inicio">
      <span className="main__badge">
        Estudiante · Escuela Politécnica Nacional · Quito
      </span>

      <h1>
        Diseño y programo interfaces claras, accesibles y que se adaptan a
        cualquier pantalla.
      </h1>

      <p className="main__subtitle">
        Estudiante de Desarrollo de Software · Escuela Politécnica Nacional
      </p>

      <div className="main__actions">
        <a className="btn btn--primary" href="#project">Ver proyectos</a>
        <a className="btn btn--secondary" href="#contact">Descargar CV</a>
      </div>
    </main>
  )
}

