// import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Searchbox from './Searchbox';
import Infobox from './Infobox';
import { useState } from 'react';
import "./icons.css";
function Parentbox(){
    let [cityName,setCityName]=useState("")
    let [weather,setweather]=useState(null);
        let URL="https://api.openweathermap.org/data/2.5/weather?q=";
        let KEY="39ed66dd724c5ee2b7f2a8d02d6676f1";
        let getData=async ()=>{
          try{
            let res= await fetch(`${URL}${cityName}&appid=${KEY}&units=metric`);
            let result=await res.json();
            setweather(result);
          }catch(e){
            console.log(e);
          }
            // console.log(result);
        }
        const fetchWeather=()=>{
          if(cityName){
            getData();
          }
        }
        console.log(weather);

   return(
      <>
       <Card sx={{ minWidth: 275, minHeight:400}}>
      <CardContent>
        <Typography variant='h2'></Typography>
        <Typography variant="body2">
          <Searchbox setCityName={setCityName} fetchWeather={fetchWeather}/>
          <Infobox  weather={weather}/>
        </Typography>
      </CardContent>
    </Card>
      </>
    
   )
    
}
export default Parentbox