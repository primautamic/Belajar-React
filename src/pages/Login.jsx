import { useNavigate } from 'react-router-dom'

function Login ({ onLogin }) {
    const navigate = useNavigate()

    function handleLogin() {
        onLogin()
        navigate('/dashboard')


    }

return (
    <div className='text-center py-20'>
        <h1 className='text-4xl font-bold text-gray-800 mb-4'>Login</h1>
        <button
            onClick={handleLogin}
            className=''
            >
            Masuk sebagai user
            </button>
        </div>
)
}

export default Login

