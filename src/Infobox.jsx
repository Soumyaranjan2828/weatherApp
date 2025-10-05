import { useEffect, useState } from "react";
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import SunnyIcon from '@mui/icons-material/Sunny';
import AirIcon from '@mui/icons-material/Air';

export default function Infobox({weather}){
    
return(
    <>
    <h2>{weather?.main?.temp}C</h2>
    <SunnyIcon className="icon" style={{color:"gold",fontSize:50}}/>
    <h3>{weather?.weather[0]?.description}</h3>
    <p>< WaterDropIcon className="icon" style={{color:"blue", fontSize:30}}/>humidity:{weather?.main?.humidity}% &nbsp;&nbsp;&nbsp;<AirIcon className="icon" style={{color:"seagreen"}} />Wind: {weather?.wind?.speed} m/s</p>
    </>

)
};