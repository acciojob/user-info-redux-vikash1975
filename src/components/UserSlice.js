import { createSlice } from "@reduxjs/toolkit";

const UserSlice=createSlice({
    name:"user",
    initialState:{
        name:"",
        email:"",
    },

    reducers:{
        updateName:(state,action)=>{
            state.name=action.payload;
        },

        updateEmail:(state,action)=>{
            state.email=action.payload;
        }
    }
});

export const {updateEmail,updateName}=UserSlice.actions;

export default UserSlice.reducer;