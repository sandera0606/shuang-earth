
import { useState, useEffect } from 'react'

const ISS_URL = "https://api.wheretheiss.at/v1/satellites/25544";
const WAIT_TIME = 5000;

export function useIss(){
  const [data, setData] = useState(null);
  useEffect(()=>{
    let ignore = false
    async function fetchData(){
      try{
        const response = await fetch(ISS_URL);
        if(!response.ok){
          throw new Error(`Response status: ${response.status}`);
        }
          const result = await response.json();
        if(!ignore){
          setData(result);
        }
      }catch(error){
        if(!ignore){
          console.error(error.message);
        }
      }
    }

    fetchData();

    const id = setInterval(fetchData, WAIT_TIME)

    return()=>{
      ignore = true
      clearInterval(id)
    }
  }, []);
  return data;
}