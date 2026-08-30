import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'

/** Soft radial-gradient texture for galaxy core glow (avoids hard-edged discs). */
function useGlowTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 128
    const ctx = canvas.getContext('2d')
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    gradient.addColorStop(0, 'rgba(255, 240, 252, 0.95)')
    gradient.addColorStop(0.3, 'rgba(244, 205, 255, 0.4)')
    gradient.addColorStop(0.65, 'rgba(210, 170, 255, 0.12)')
    gradient.addColorStop(1, 'rgba(210, 170, 255, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 128, 128)
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
  }, [])
}

function ParallaxRig({ strength = 0.6 }) {
  const { camera, pointer } = useThree()
  const target = useMemo(() => new THREE.Vector3(0, 0, 0), [])

  useFrame((_, delta) => {
    const damp = 1 - Math.pow(0.0015, delta)
    camera.position.x += (pointer.x * strength - camera.position.x) * damp
    camera.position.y += (pointer.y * strength - camera.position.y) * damp
    camera.lookAt(target)
  })

  return null
}

/**
 * Classic procedural spiral galaxy: particles distributed along arms with
 * exponential falloff, colored from a hot core to cool outer arms.
 */
function SpiralGalaxy({
  count = 11000,
  radius = 10,
  branches = 4,
  spin = 1.15,
  randomness = 0.32,
  randomnessPower = 2.8,
  insideColor = '#f5c6ff',
  outsideColor = '#3b6fd4',
  position = [5.5, 2.6, -13],
  rotation = [0.95, 0.15, 0.55],
  scale = 1.15,
  rotationSpeed = 0.022,
}) {
  const points = useRef()
  const glowTexture = useGlowTexture()

  const [positions, colors] = useMemo(() => {
    const positionsArray = new Float32Array(count * 3)
    const colorsArray = new Float32Array(count * 3)
    const colorInside = new THREE.Color(insideColor)
    const colorOutside = new THREE.Color(outsideColor)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const r = Math.pow(Math.random(), 1.5) * radius
      const branchAngle = ((i % branches) / branches) * Math.PI * 2
      const spinAngle = r * spin

      const randX =
        Math.pow(Math.random(), randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * randomness * r
      const randY =
        Math.pow(Math.random(), randomnessPower) *
        (Math.random() < 0.5 ? 1 : -1) *
        randomness *
        r *
        0.45
      const randZ =
        Math.pow(Math.random(), randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * randomness * r

      positionsArray[i3] = Math.cos(branchAngle + spinAngle) * r + randX
      positionsArray[i3 + 1] = randY
      positionsArray[i3 + 2] = Math.sin(branchAngle + spinAngle) * r + randZ

      const mixed = colorInside.clone().lerp(colorOutside, r / radius)
      colorsArray[i3] = mixed.r
      colorsArray[i3 + 1] = mixed.g
      colorsArray[i3 + 2] = mixed.b
    }

    return [positionsArray, colorsArray]
  }, [count, radius, branches, spin, randomness, randomnessPower, insideColor, outsideColor])

  useFrame((state) => {
    if (!points.current) return
    points.current.rotation.y = state.clock.elapsedTime * rotationSpeed
  })

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          sizeAttenuation
          depthWrite={false}
          vertexColors
          blending={THREE.AdditiveBlending}
          transparent
          opacity={0.9}
        />
      </points>
      {/* Galactic core glow: soft camera-facing sprite that fades out radially */}
      <sprite scale={[radius * 0.42, radius * 0.42, 1]}>
        <spriteMaterial
          map={glowTexture}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.8}
          toneMapped={false}
        />
      </sprite>
    </group>
  )
}

function DriftingComet({ start = [-14, 6, -9], speed = 0.05, color = '#bfdbfe' }) {
  const ref = useRef()

  useFrame((state) => {
    if (!ref.current) return
    const t = (state.clock.elapsedTime * speed) % 1.4
    ref.current.position.set(start[0] + t * 22, start[1] - t * 7, start[2])
    ref.current.material.opacity = t < 0.05 || t > 1.2 ? 0 : 0.85
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.05, 12, 12]} />
      <meshBasicMaterial color={color} transparent toneMapped={false} />
    </mesh>
  )
}

function SceneContents() {
  return (
    <>
      <ambientLight intensity={0.35} />

      <Stars radius={80} depth={60} count={4200} factor={3.8} saturation={0.25} fade speed={0.6} />
      <Sparkles count={130} scale={[22, 14, 12]} size={2.6} speed={0.28} opacity={0.5} color="#e9d5ff" />
      <Sparkles count={60} scale={[18, 10, 8]} size={4} speed={0.18} opacity={0.35} color="#fde68a" />

      <SpiralGalaxy />
      <SpiralGalaxy
        count={4500}
        radius={6}
        branches={3}
        spin={1.5}
        insideColor="#fde3b0"
        outsideColor="#7c3aed"
        position={[-8, -3.4, -16]}
        rotation={[1.25, -0.2, -0.4]}
        scale={0.85}
        rotationSpeed={-0.03}
      />

      <DriftingComet />
      <DriftingComet start={[-16, -1, -12]} speed={0.033} color="#f5d0fe" />

      <ParallaxRig />
    </>
  )
}

export default function BackgroundScene() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 9], fov: 55 }}
      >
        <Suspense fallback={null}>
          <SceneContents />
        </Suspense>
      </Canvas>
    </div>
  )
}
