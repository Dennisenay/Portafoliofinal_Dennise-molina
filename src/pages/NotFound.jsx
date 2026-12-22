import { Link } from 'react-router'
import './Pages.css'

const NotFound = () => {
  return (
    <div className="page">
      <h1>NotFound</h1>
      <button><Link to="/">Regresar</Link></button>
    </div>
  )
}

export default NotFound
