import { useGLTF } from '@react-three/drei'

// set up looping animations and materials

export function Shuang(props) {
  const { scene, nodes, animations } = useGLTF('./shuang.glb')
  console.log(nodes, animations)

  return <primitive object={scene} {...props} />
}

useGLTF.preload('/shuang.glb')