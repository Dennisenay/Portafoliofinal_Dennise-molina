import { Link } from 'react-router'
import './Pages.css'

const Register = () => {
  return (
    <div className="page">
      <h1>Register page</h1>
      <button><Link to="/">Regresar</Link></button>
    </div>
  )
}

export default Register
