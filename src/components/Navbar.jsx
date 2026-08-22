import { NavLink } from 'react-router-dom'

const style = ({ isActive }) => {
    const base = "px-3 py-2 rounded-lg transition text-sm font-medium"
    return isActive
        ? `${base} bg-blue-100 text-blue-700`
        : `${base} text-gray-600 hover:bg-gray-100`

}


function Navbar({ isLoggedIn, onLogout}) {
    return (
        <nav>
            <NavLink to="/" className={style}>Home</NavLink>
            <NavLink to="/about" className={style}>About</NavLink>
            <NavLink to="/dashboard" className={style}>Dashboard</NavLink>
        
        <span className='ml-auto'>
            {isLoggedIn ? (
                <button 
                    onClick={onLogout}
                    className=""
                >
                Logout
                </button>
            ) : (
                <NavLink to="/login" className={style}>Login</NavLink>
            )}
        </span>
        </nav>
    )
}
export default Navbar