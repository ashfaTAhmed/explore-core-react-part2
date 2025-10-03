
import './App.css'
import Batsman from './batsMan'
import Counter from './counter'

function App() {

  function handleClick(){
    alert('I am Clicked.')
  }
  //most used
  const handleClick2 =()=>{
    alert('I am Clicked 2.')
  }

  const handleAdd5 = (num)=>{
    const newNum = num+5;
    alert(newNum)
  }


  


  return (
    <>
      <h1>Vite + React</h1>


      <Counter></Counter>
      <Batsman></Batsman>

      {/* <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click Me 2</button>
      <button onClick={() => handleAdd5(10)}>Click Add 5</button> */}


    </>  
      
  )
}

export default App
