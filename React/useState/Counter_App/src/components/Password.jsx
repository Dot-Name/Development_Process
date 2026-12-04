import {useState} from 'react';
export default function Password(){
    const [hidden, setHidden] = useState(true);
    return(
        <>
            <div className="bg-red-400 flex flex-col gap-10 m-auto mt-10 p-10 w-5/12 rounded-md">
            <h1 className="m-auto text-bold text-3xl">Password - Hidden/Show</h1>
                <form className="flex gap-4 mx-auto">
                    <label className="text-3xl ">Password</label>
                    <input type={hidden?"password":"text"} className="bg-white rounded-md w-7/12"></input>
                    <button onClick={()=>setHidden(hidden?false:true)} type="button" className="px-3 py-2 bg-gray-800 text-white rounded-md">{hidden?"Show":"Hide"}</button>
                </form>
            </div>
        </>
    )
}