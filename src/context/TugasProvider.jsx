import { useState } from "react";
import { TugasContext} from "./TugasContext"


// provider berisi semua state + fungsi CRUD tugas
export function TugasProvider({ children }) {


  const [tugas, setTugas] = useState([
    {id: 1, teks: "Belajar React"},
    {id: 2, teks: "Ngoding CRUD"},
    {id: 3, teks: "Ngoding"},

  ])

    const[teks, setTeks] = useState("")
    const[editId, setEditId] = useState(null)
    const[editTeks, setEditTeks] = useState("")

  function tambah() {
    if (teks === "") {
      alert("Tugas tidak boleh kosong")
      return;
    }

    const baru = {id: Date.now(), teks: teks} // atau teks aja lgsg
    setTugas([...tugas, baru])

    setTeks("")
  }

  function simpanEdit(id) {
    console.log(editTeks); //biar tau isi editteks apa
    setTugas(
      tugas.map((t) => (t.id === id ? {...t, teks: editTeks} :t))
      )
      setEditId(null)
      setEditTeks("")
  }

  function batalEdit() {
    setEditTeks(null)
    setEditTeks("")

  }

    function mulaiEdit(item){
        setEditId(item.id)
        setEditTeks(item.teks)
      }


  function hapus(id) {
    setTugas(tugas.filter((t) => t.id !== id))
  }



//3. sediakan semua nilai lewat value

return (
    <TugasContext.Provider
    value={{
        tugas,
        teks,
        setTeks,
        editId,
        editTeks,
        setEditTeks,
        tambah,
        mulaiEdit,
        simpanEdit,
        batalEdit,
        hapus,
        nilaiKu:10
    }}
    >
      {children}

    </TugasContext.Provider>

    )
}