import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import Users from './Users';

function App() {
  const [data,setData]= useState("");

  const handleData=()=>{
  setData("hello")
  }
  const handeOtherMethod=()=>{
    return "abcd"
  }
  return (
    <div className="App">
      <p>First React Test case</p>
      <button  data-testid="btn1" onClick={handleData}>Update Data</button>
      <h1>{data}</h1>
      {/* <input type='text'
      placeholder='Enter User Name'
      name='username'
      id='userId'
      value="praveen"
      /> */}
      <img  title="Placeholder Image" src='https://placehold.co/600x400'/>
      {/* <br/>
      <br/>
      <br/>
      <input type='text' value={data} onChange={(e)=>setData(e.target.value+"test")}/> */}
      <Users/>
    </div>
  );
}

export default App;
