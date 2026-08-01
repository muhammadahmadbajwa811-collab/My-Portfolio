import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, Trail } from '@react-three/drei'
import * as THREE from 'three'

/** Low-poly stylized planet with a soft atmosphere shell. */
function Planet() {
  const ref = useRef()

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.14
  })

  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.55, 5]} />
        <meshStandardMaterial
          color="#5b21b6"
          emissive="#2e1065"
          emissiveIntensity={0.6}
          roughness={0.55}
          metalness={0.35}
          flatShading
        />
      </mesh>
      {/* Atmosphere glow */}
      <mesh scale={1.12}>
        <sphereGeometry args={[1.55, 48, 48]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.11} side={THREE.BackSide} />
      </mesh>
      <mesh scale={1.05}>
        <sphereGeometry args={[1.55, 48, 48]} />
        <meshBasicMaterial color="#e879f9" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
    </group>
  )
}

/** Instanced asteroid belt circling the planet. */
function AsteroidBelt({ count = 420, inner = 2.35, outer = 3.35 }) {
  const ref = useRef()

  const asteroids = useMemo(() => {
    const dummy = new THREE.Object3D()
    return Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2
      const radius = inner + Math.random() * (outer - inner)
      return {
        angle,
        radius,
        y: (Math.random() - 0.5) * 0.16,
        scale: Math.random() * 0.05 + 0.015,
        speed: 0.05 + Math.random() * 0.08,
        rot: Math.random() * Math.PI,
        dummy,
      }
    })
  }, [count, inner, outer])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    asteroids.forEach((asteroid, i) => {
      const angle = asteroid.angle + t * asteroid.speed
      asteroid.dummy.position.set(
        Math.cos(angle) * asteroid.radius,
        asteroid.y,
        Math.sin(angle) * asteroid.radius
      )
      asteroid.dummy.rotation.set(asteroid.rot + t * 0.4, asteroid.rot, 0)
      asteroid.dummy.scale.setScalar(asteroid.scale)
      asteroid.dummy.updateMatrix()
      ref.current.setMatrixAt(i, asteroid.dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[null, null, count]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#c4b5fd" roughness={0.7} metalness={0.4} flatShading />
    </instancedMesh>
  )
}

/** Translucent flat ring discs, Saturn style. */
function RingDiscs() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.3, 3.4, 96]} />
        <meshBasicMaterial
          color="#c084fc"
          transparent
          opacity={0.14}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.45, 2.85, 96]} />
        <meshBasicMaterial
          color="#f0abfc"
          transparent
          opacity={0.2}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

function Moon({ radius, speed, size, color, offset = 0, tilt = 0.25 }) {
  const ref = useRef()

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime * speed + offset
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t * 0.9) * radius * tilt, Math.sin(t) * radius)
  })

  return (
    <Trail width={1.4} length={6} color={color} attenuation={(w) => w * w}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[size, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.9}
          roughness={0.4}
          flatShading
        />
      </mesh>
    </Trail>
  )
}

function PlanetSystem() {
  const group = useRef()

  useFrame((state) => {
    if (!group.current) return
    const { x, y } = state.pointer
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x * 0.45, 0.045)
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      0.32 - y * 0.28,
      0.045
    )
  })

  return (
    <group ref={group} rotation={[0.32, 0, 0.14]}>
      <Float speed={1.3} rotationIntensity={0.12} floatIntensity={0.7}>
        <Planet />
        <AsteroidBelt />
        <RingDiscs />
      </Float>

      <Moon radius={4.1} speed={0.5} size={0.16} color="#7dd3fc" />
      <Moon radius={4.6} speed={-0.34} size={0.12} color="#f0abfc" offset={2.4} tilt={0.45} />
      <Moon radius={5.05} speed={0.26} size={0.09} color="#fde68a" offset={4.6} tilt={0.6} />

      <Sparkles count={80} scale={8} size={2.8} speed={0.35} opacity={0.7} color="#e9d5ff" />
    </group>
  )
}

export default function HeroCore() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 1.2, 8.6], fov: 48 }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 6, 5]} intensity={2.6} color="#e0e7ff" />
        <pointLight position={[-5, -2, 4]} intensity={55} color="#e879f9" distance={24} />
        <pointLight position={[5, 3, -4]} intensity={45} color="#38bdf8" distance={24} />
        <PlanetSystem />
      </Suspense>
    </Canvas>
  )
}
