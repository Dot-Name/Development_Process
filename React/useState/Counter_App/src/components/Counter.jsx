import {useState} from "react"

export default function Counter(){
    const [counter, setCounter] = useState(0);
    function Decrease(){
        if(counter){
            setCounter(prev => prev - 1);
        }
        return;
    }
    return(
        <>
            <div className="flex flex-col gap-2 w-5/12 bg-blue-300 mt-10 p-10 m-auto rounded-lg">
                <h1 className="text-center bold text-3xl mb-10">Counter App</h1>
                <div className="flex gap-2 m-auto">
                    <button onClick={()=>setCounter(prev => prev + 1)} className="px-3 py-2 bg-green-500 text-white hover:bg-green-400 rounded-md">Increase</button>
                    <p className="text-2xl bold">{counter}</p>
                    <button onClick={Decrease} className="px-3 py-2 bg-green-500 text-white hover:bg-green-400 rounded-md">decrease</button>
                </div>
                <button onClick={()=>setCounter(0)} className="px-3 py-2 bg-green-500 text-white hover:bg-green-400 rounded-md  w-5/12 m-auto">Reset</button>
            </div>
        </>
    )
}