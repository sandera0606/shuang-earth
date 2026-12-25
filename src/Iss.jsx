import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Shuang } from './Shuang'

export function ISS({ position }) {
  const spinner = useRef()

  useFrame((state, delta) => {
    spinner.current.rotation.y += delta * 0.3
    spinner.current.rotation.x += delta * 0.2
  })

  return (
    <group position={position}>
      <group ref={spinner}>
        <pointLight color="orange" intensity={0.05} distance={1} />
        <Shuang scale={0.02}/>
      </group>
    </group>
  )
}