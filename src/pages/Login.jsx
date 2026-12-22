import { Link } from 'react-router'
import Swal from 'sweetalert2'
import './Pages.css'

const Login = () => {
  const Mensaje = () => {
    Swal.fire({
      title: 'Bienvenida',
      text: 'Has ingresado correctamente',
      icon: 'success',
      confirmButtonText: '<a href="/dashboard">Continuar</a>',
    })
  }

  return (
    <div className="page">
      <h1>Login page</h1>
      <button onClick={Mensaje}>Ingresar</button>
      <button><Link to="/">Regresar</Link></button>
    </div>
  )
}

export default Login
