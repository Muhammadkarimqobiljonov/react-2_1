import React, {useState} from 'react'

const App = () => {
  const [bgColor, setBgColor] = useState('bg-black')
  const changeToRed = () => setBgColor('bg-red-700')
  const changeToGreen = () => setBgColor('bg-lime-500')
  const changeToBlue = () => setBgColor('bg-blue-700')


  const buttonStyle = 'rounded-full px-4 py-1 text-white font-bold'






  return (
    <div className={`min-h-screen flex items-center justify-center gap-10 ${bgColor} transition-colors duration-500`}>
      <div>
        <button
        onClick={changeToRed}
        className={`${buttonStyle} bg-red-500 hover:opacity-90`}
        >Red</button>
        <button
        onClick={changeToGreen}
        className={`${buttonStyle} bg-lime-400 hover:opacity-90`}
        >Green</button>
        <button
        onClick={changeToBlue}
        className={`${buttonStyle} bg-sky-500 hover:opacity-90`}
        >BLue</button>
      </div>
    </div>
  )
}

export default App
