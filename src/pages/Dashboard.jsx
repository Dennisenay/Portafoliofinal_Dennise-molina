import { Link } from 'react-router'
import './Pages.css'

const Dashboard = () => {
  return (
    <div className="page">
      <h1>Admin Dashboard</h1>
      <button><Link to="/">Regresar</Link></button>
    </div>
  )
}

export default Dashboard
