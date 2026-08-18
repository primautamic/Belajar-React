// function TugasList ({
//     item,
//     editId,
//     editTeks,
//     setEditTeks,
//     onEdit,
//     onSimpan,
//     onBatal,
//     onHapus 

import { useContext } from "react"
import { TugasContext } from "../context/TugasContext"

// }) {

//     return (
//         <ul className="space-y-3">
//             {TugasList.map((t) => (
//             <TugasItem
//                 Key={t.id}
//                 item={t}
//                 editId={editId}
//                 editTeks={editTeks}
//                 setEditTeks={editTeks}
//                 onEdit={editTeks}
//                 onSimpan={onSimpan}
//                 onBatal={onBatal}
//                 onHapus ={onHapus}
//             />
//             )
//             )}
//         </ul> 
//     )
// }

// export default TugasList

function TugasList() {
  const { tugas } = useContext(TugasCotext)


  return (
    <ul className="space-y-3">
     {tugas.map((t) => (
      <TugasItem key={t.id} item={t} />
     ))}
    </ul>
  )
}

export default TugasList