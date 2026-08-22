import { useContext } from 'react'
import TugasList from '../components/TugasList.jsx'
import { TugasContext } from '../context/TugasContext.js'
import { useToggle } from  '../hooks/useToggle.js'


function Dashboard() {
    const {tugas, teks, setTeks, tambah} = useContext(TugasContext)
     //custom hook: Toggle form input
    const [formBuka, toggleForm] = useToggle(true)
      
    
    return (    
        <>
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 py-10 px-4">
      <div className="max-w-lg mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Daftar Tugas
        </h1>
        <p className="text-gray-500 text-center mb-8">
          Kelola tugas harianmu dengan mudah
        </p>

    <div className="text-centermb-4">
      <button
      onClick={toggleForm}
      className='px-4 py-1 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg'
      >
        {formBuka ? 'Sembunyikan Form' : 'Tampilkan Form' }
      </button>
      </div>

      

{/* CREATE - dikontrol useToggle */}
        {formBuka && (
        <div className="flex gap-2 mb-6">
          <input
            value={teks}
            onChange={(e) => setTeks(e.target.value)}
            placeholder="Tambah tugas baru"
            className="flex-1 px-3 py-2 rounded-lg border bg-white outline-gray-300 outline-1"
          />

          <button
            onClick={tambah}
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg"
          >
            Tambah
          </button>
        </div>
      )}


{/* READ + UPDATE + DELETE */}
        {tugas.length === 0 ? (
          <p className="text-center text-gray-400 py-8">
            Belum ada tugas. Yuk tambah!
          </p>
        ) : (
          <TugasList />
        )}

        <p className='text-center text-sm text-gray-400 mt-8'>
          {tugas.length} Tugas Tercatat
        </p>
        </div>
        </div>
        </>
      )
}
export default Dashboard