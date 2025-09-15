import { useState } from 'react';
import './App.css';
import ToDo from './ToDo';
import Actor from './Actor';
import Counter from './Counter';
import Batsman from './Batsman';


function App() {
  const handleAdd = (num)=>{
    const newNum = num+5;
    alert(newNum);
  }
  function handleClick(){
    alert('I am clicked')
  }
  const handleClick3 = ()=>{
    alert('clicked 2')
  }
  return (
    <>
     <h3>Vite</h3>
     <Batsman></Batsman>
     <Counter></Counter>
     <button onClick={handleClick}>Click Me</button>
     <button onClick={handleClick3}>Click Me</button>
     <button onClick={()=>handleAdd(10)}>Click Me</button>
     
      
      
    </>
  )
}
function Player({name,runs}){
  return(
    <div>
      <h3>Name:{name} </h3>
      <p>Runs:{runs} </p>
    </div>
  )
}
function Student(props){
  console.log(props);
  return(
    <>
    <div className='student' style={
    {
      background: 'green'
    }
    }>
      <h1>Developer: {props.name}</h1>

    </div>

    </>
  )
}
function Person(){
  const personStyle={
    color: 'red',
    textAlign: 'right'
  }
  return(
    <p style={personStyle}>I am a person</p>
  )
}

function Sports(){
  return(
    <h1>Cricket</h1>
  )
}

export default App
