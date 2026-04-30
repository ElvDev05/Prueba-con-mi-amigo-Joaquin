import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)


function handleClick(){

  if(count < 20){
    setCount((count) => count + 1)}
  }
function handleResta(){
  if(count > 0){
    setCount((count) => count - 1)
  }
}
function restartCount(){
  setCount(0);
}


  return (
    <>
      <section id="center">
       
        <div>
          <h1>Contador</h1>
        </div>
        <button
          type="button"
          className="counter"
          onClick={handleClick}
        >
          Count is {count}
        </button>

        <button
          type="button"
          className="counter"
          onClick={handleResta}
        >
          Count is {count}
        </button>
    
        <button
          type="button"
          className="counter"
          onClick={restartCount}
        >
          Count is {count}
        </button>



      </section>

      <div className="ticks"></div>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}





export default App
