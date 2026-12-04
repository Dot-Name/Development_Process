import './App.css'
import Counter from './components/Counter.jsx'
import Password from './components/Password.jsx'
import TextArea from './components/TextArea.jsx'
const App = ()=> {
  // const [count, setCount] = useState(0);
  // const [show, setShow] = useState(false);
  // const [message, setMessage] = useState('');
  // const [darkMode, setDarkMode] = useState(false);
  // function inc(){
  //   setCount(count + 1);
  // }

  // function dec(){
  //   if(count > 0){
  //     setCount(count - 1);
  //   }
  // } 
  // function reset(){
  //   setCount(0);
  // }

  // function passwordShow(){
  //   show?setShow(false):setShow(true);
  // }
  // function Character(event){
  //   setMessage(event.target.value);
 
  // }
  // function toggleDarkMode(){
  //   setDarkMode(prev=>!prev);
  // }

  return (
    <div className="  w-dvw h-dvh">
{/* 
      <div >
        <h1>Counter</h1>
        <button onClick={inc} className='bg-blue-500 text-white px-4 py-2 rounded'>Increase</button>
        <div>Counter: {count}</div>
        <button onClick={dec} className='bg-red-500 text-white px-4 py-2 rounded'>Decrease</button>
        <button onClick={reset} className='bg-yellow-500 text-white px-4 py-2 rounded'>Reset</button>
      </div>

      <div >
        <h1 className='text-xl font-bold'>Password Hidden</h1>
        <form>
          <input type={show?"text":"password"} className='border border-gray-300 rounded py-2 px-4'></input>
          <button type="button" onClick={passwordShow} className='bg-green-500 text-white px-4 py-2 rounded'>{show?"Hide":"Show"}</button>
        </form>
      </div>


      <div>
        <h1 className='text-xl font-bold'>Character Counter</h1>
        <textarea value={message} maxLength={100} onChange={Character} className='border border-gray-300 rounded py-2 px-4'></textarea>
        <p className='text-sm text-gray-500'>Character: {message.length}/100</p>
        <p className='text-sm text-gray-500'>Remaining: {100 - message.length}</p>
      </div>

      <div className={`w-100 h-100 ${darkMode?'bg-gray-800':'bg-white'}   flex flex-col justify-center items-center gap-5`}>
        <h1 className={`${darkMode?'text-white':'text-black'} text-xl font-bold`}>Dashboard</h1>
        <button className={`${darkMode?'text-white':'text-black'} bg-${darkMode?'gray-600':'gray-300'} hover:bg-${darkMode?'gray-700':'gray-400'} px-4 py-2 rounded`} onClick={toggleDarkMode}>{darkMode? "Dark Mode" : "Light Mode"}</button>
      </div>
       */}

       
       <Counter/>
      <Password/>
      <TextArea/>
    </div>
  )
}



export default App
