
import './App.css'
import ToDo from './todo';
import Actor from './actor';
import Singer from './singer';


function App() {
  const actors =['bappa', 'omor sani' , 'salman shah','Jashim'];

  const singers =[
    {id:1,name :'atif ashlam',age:55},
    {id:2,name :'Tahsan',age:45},
    {id:3,name :'Emran',age:39},
  ]

  return (
    <>
     <h1>vite + react</h1>
     {
      singers.map(singer => <Singer singer={singer}></Singer> )
     }



    {
      actors.map(actor => <Actor actor={actor}></Actor>)
    }



















     {/* <ToDo task ='learning react ' isDone ={true} time =''></ToDo>
     <ToDo task ='learning html ' isDone ={false}time =''></ToDo>
     <ToDo task ='learning css ' isDone ={true}time =''></ToDo> */}
     {/* <Person></Person>
     <Sports name ='Bangladesh'></Sports>
     <Sports name ='india '></Sports>
     <Player name = 'ABD-Villiers' runs="10000"></Player> */}
    
    </>
  )
}


//object  
const personStyle ={
  color:'red'
}


function Person(){
  const age = 17;
  return(
    <p style={personStyle}>i am a person and my age is :{age}</p>
  )
}



function Sports(props){
  console.log(props)
  return(
    <div style={{
      border:'2px solid green',
      borderRadius:'5px',
      margin:'10px',
      padding:'10px 15px 25px 20px',
      textAlign:'center'
    }}>
      <h3>cricket</h3>
      <p>{props.name} playing to win and loose</p>
    </div>
  )
}

// destructuring object

function Player({name,runs}){
  return(
    <div className='student'>
      <h3>Name: {name} </h3>
      <p>Runs: {runs} </p>



    </div>
  )
}

export default App
