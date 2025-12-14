
import React from "react";
import { useDispatch,useSelector } from "react-redux";
import {updateName ,updateEmail} from './UserSlice';

function App(){
  const {name,email}=useSelector((state)=>state.user);
  const dispatch=useDispatch();
  return(
    <div>
      <h1>User Information</h1>
      <input type="text" placeholder="enter name" value={name}  onChange={(e)=>dispatch(updateName(e.target.value))}></input><br /><br />
      <input type="email" placeholder="enter email" value={email} onChange={(e)=>dispatch(updateEmail(e.target.value))}></input>
      <p><span>Name:{name}</span></p>
      <p><span>Email:{email}</span></p>
    </div>
  )
}
export default App;