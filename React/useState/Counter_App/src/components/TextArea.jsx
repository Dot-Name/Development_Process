import {useState} from 'react'
export default function TextArea(){
    const [message,setMessage] = useState('');
    function countHandler(event){
        setMessage(event.target.value);
    }
    return(
        <>
            <div className="bg-green-400 flex flex-col gap-10 m-auto mt-10 p-10 w-5/12 rounded-md">
                <h1 className="m-auto text-bold text-3xl">TextArea - Text Counter</h1>
                <textarea MaxLength={100} className="bg-white rounded-md text-gray-800" value={message} onChange={countHandler}></textarea>
                <p>{message.length}/100</p>
            </div>
        </>
    )
}