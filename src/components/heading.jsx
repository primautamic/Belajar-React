// function Heading(props) {
//     console.log(props);
//     return <h1>HeadingGGG {props.title} {props.description} </h1>

// }

// cara lain mnggil props
function Heading({title,description}) {
    return <h1 className="text-6xl">HeadingGGG {title} {description} </h1>
}



// //export lokal
// export function Heading() {
//     return <h1>HeadingGGG</h1>

// }

//nulis pakai arrow function
// const Heading = () => {
//     return <h1>HeadingGGG</h1>

// }


//CIRI fungsi komponen: awalan hrus huruf besar, beda sama function biasa. kalo nama file boleh kecil
export default Heading

