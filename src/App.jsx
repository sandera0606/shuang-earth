import { useState, useEffect } from 'react'
import { fetchIssData } from './fetchIssData'
import './App.css'


function App() {
  const data = fetchIssData();
  return(
    <>
      {data && <p>Latitude: {data.latitude}</p>}
    </>
  )
}

export default App
