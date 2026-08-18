// function Card() {
//     return (
//         <>
//         <div className="w-1/2 mt-20 mx-auto bg-gray-200 outline-2">
//         <h1>Contoh Card</h1>
//         <p>Bikin style syntax tailwind css tapi di jsx</p>
//         </div>
        
//         </>
//     )
// }


// export default Card

function Card() {
  return (
    <div className="mx-0 w-1/4 bg-pink-500 p-10 rounded-lg">
      <h2 className="text-3xl font-bold text-white">
        Contoh Card
      </h2>

      <p className="text-white">
        {/* Bikin style syntax Tailwind CSS tapi di JSX */}
      </p>
    </div>
  )
}

export default Card