import './App.css'
import { useIss } from './useIss.js'
import { createRoot } from 'react-dom/client'
import { Suspense } from 'react'
import { Canvas, useLoader } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { TextureLoader } from 'three'
import { latLonToPosition } from './math.js'

function Scene(){
  const colorMap = useLoader(TextureLoader, './earth-texture.jpg');
  return(<>
    <ambientLight intensity={1} />
    <directionalLight position={[5, 3, 5]} intensity={2} />
    <mesh>
      <sphereGeometry args={[1, 10, 10]} />
      <meshStandardMaterial
        map={colorMap}
        emissiveMap={colorMap}
        emissive= {0xffffff}
        emissiveIntensity={1.5}
        roughness={1}
      />
    </mesh>

    <mesh
      position={latLonToPosition(43.7, -79.4, 1)}
    >
      <sphereGeometry
        args={[0.03, 16, 16]} 
      />
      <meshStandardMaterial 
        color={"red"}
        emissive={0xff0000}
      />
    </mesh>
  </>)
}


function App() {
  const data = useIss();
  return(
    <>
      <div className="canvas">
        <Canvas dpr={0.9} gl={{ antialias: false }}>
          <Scene />
          <OrbitControls
            enablePan={false}
            minDistance={1.5}
            enableDamping={true}
            
          />
        </Canvas>
          <div className="info">
            <h2>International Shuang Station</h2>
            {data ? (
              <div>
                <p>Latitude: {data.latitude.toFixed(2)}°</p>
                <p>Longitude: {data.longitude.toFixed(2)}°</p>
                <p>Altitude: {Math.round(data.altitude)} km</p>
                <p>Speed: {Math.round(data.velocity).toLocaleString()} km/h</p>
              </div>
            ) : (
              <p>Loading...</p>
            )}
          </div>
      </div>
    </>
  )
}

export default App
