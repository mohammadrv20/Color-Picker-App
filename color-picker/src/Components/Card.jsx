import { useState } from 'react';
import '../App.css'

export default function Card(){
    const[color , setColor] = useState()


    function colorField(event){
        console.log(event.target.value);
        let selectColor = event.target.value;
        setColor(selectColor)
        
    }
    return(
        <>
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-100">
        <div className='flex justify-center flex-col items-center h-100 bg-mist-500 w-80 gap-5 rounded-2xl shadow-2xl'>
        <h1 className='text-white'>The Color Picker</h1>
        <div className='rounded-full w-20 h-20 border-2 border-emerald-500' style={{backgroundColor : color}}></div>
        <input onChange={colorField} type="color" value={color} />
        <p className='text-white'>the color code is : <span style={{color: color}}>{color}</span></p>
        </div>
        </div>
        </>

    )
}