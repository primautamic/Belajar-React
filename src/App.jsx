// import Heading from './components/heading.jsx' 
//janganlupa import file dulu di sini 
//kalo function heading diexport local, bukan global/default maka tulisan heading harus kurung kurawal
import { useContext, useState } from 'react'
import Heading from './components/heading.jsx' 
import Card from './components/card.jsx' 
import { Batch } from './variable/const.js'
import TugasList from './components/TugasList.jsx'
import { TugasContext } from './context/TugasContext.js'




function App () { //satu app.jsx bisa nampung banyak fungsi, nanti diekport tiap fungsinya, tapi kalo mentor prefer beda function bikin beda file biar rapi
 const {tugas, teks, salinTeks, tambah} =useContext(TugasCotext)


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

        <p className="text-center text-sm text-gray-400 mt-8">
          {tugas.length} tugas tercatat
        </p>
      </div>
    </div>

      

{/* CREATE */}
        <div className="flex gap-2 mb-6">
          <input
            value={teks}
            onChange={(e) => setTeks(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && tambah()}
            placeholder="Tulis tugas baru..."
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
          />
          <button
            onClick={tambah}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-sm cursor-pointer transition"
          >
            Tambah
          </button>
        </div>

{/* READ + UPDATE + DELETE */}
        {tugas.length === 0 ? (
          <p className="text-center text-gray-400 py-8">
            Belum ada tugas. Yuk tambah!
          </p>
        ) : (
          <TugasList />
        )}



</>
      )

  }

    export default App