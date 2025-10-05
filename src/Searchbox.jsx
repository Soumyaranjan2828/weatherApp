import TextField from '@mui/material/TextField';
import SunnyIcon from '@mui/icons-material/Sunny';
import { useState } from 'react';
// import Infobox from './Infobox';
import "./icons.css";

export default function Searchbox({setCityName,fetchWeather}){
    let[IInput,setIInput]=useState("");
    
    let handleSubmit=(e)=>{
        e.preventDefault();
        fetchWeather();
        setIInput("");

    }
    let cityChange=(e)=>{
        setCityName(e.target.value);
        setIInput(e.target.value);

    }
    return(
        <>
        <h2><SunnyIcon className='icon' style={{color:"gold",fontSize:50}}/>Weather App</h2>
        <form onSubmit={handleSubmit}>
             <TextField id="outlined-search" label="city name" variant="outlined" onChange={cityChange} value={IInput} />
             <br></br>
             <button className='btn' type="submit">search</button>
        </form>
        </>
    )
}