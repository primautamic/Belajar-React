import { useState  } from "react";

//     //custom hook: toggle boolean value (bisa dipakai ulang di mana saja)
export function useToggle(awal=false) {
    const [Nilai, setNilai] = useState (awal)

    const toggle = () => setNilai((v) => !v)

    return [Nilai, toggle]
}
