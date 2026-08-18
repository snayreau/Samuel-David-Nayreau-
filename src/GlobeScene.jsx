import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { ARCS, HOME_POINT as HOME } from './content.js'

const R = 2.5

function latLonToVec3(lat, lon, r = R) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  )
}

/** Evenly distributed dot-sphere via a fibonacci lattice. */
function DotSphere({ count = 1600 }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2
      const radius = Math.sqrt(1 - y * y)
      const theta = golden * i
      arr[i * 3] = Math.cos(theta) * radius * R
      arr[i * 3 + 1] = y * R
      arr[i * 3 + 2] = Math.sin(theta) * radius * R
    }
    return arr
  }, [count])
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#5b93c4"
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function Arc({ from, to, color, offset }) {
  const pulse = useRef()
  const curve = useMemo(() => {
    const p0 = latLonToVec3(from[0], from[1])
    const p1 = latLonToVec3(to[0], to[1])
    const dist = p0.distanceTo(p1)
    const lift = 1 + (dist / (2 * R)) * 0.65
    const c0 = p0.clone().multiplyScalar(lift)
    const c1 = p1.clone().multiplyScalar(lift)
    return new THREE.CubicBezierCurve3(p0, c0, c1, p1)
  }, [from, to])

  const linePositions = useMemo(() => {
    const pts = curve.getPoints(64)
    const arr = new Float32Array(pts.length * 3)
    pts.forEach((p, i) => p.toArray(arr, i * 3))
    return arr
  }, [curve])

  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * 0.12 + offset) % 1
    pulse.current.position.copy(curve.getPoint(t))
    const s = 0.5 + Math.sin(t * Math.PI) * 1.1
    pulse.current.scale.setScalar(s)
  })

  const end = useMemo(() => latLonToVec3(to[0], to[1]), [to])

  return (
    <group>
      <line>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color={color}
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </line>
      <mesh position={end}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh ref={pulse}>
        <sphereGeometry args={[0.035, 10, 10]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

/** Monrovia — the origin of every arc, pulsing gold. */
function HomeMarker() {
  const halo = useRef()
  const pos = useMemo(() => latLonToVec3(HOME.lat, HOME.lon), [])
  useFrame(({ clock }) => {
    const s = 1 + Math.sin(clock.elapsedTime * 2.2) * 0.45
    halo.current.scale.setScalar(s)
    halo.current.material.opacity = 0.5 - Math.sin(clock.elapsedTime * 2.2) * 0.2
  })
  return (
    <group position={pos}>
      <mesh>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshBasicMaterial color="#ffb547" />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[0.11, 12, 12]} />
        <meshBasicMaterial
          color="#ffb547"
          transparent
          opacity={0.4}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

function GlobeRig() {
  const group = useRef()
  const drag = useRef({ active: false, lastX: 0, lastY: 0, velX: 0.0016, tiltX: 0.25 })
  const { gl } = useThree()

  // Start with Monrovia facing the camera.
  const initialY = Math.PI / 2 - (HOME.lon + 180) * (Math.PI / 180)

  useEffect(() => {
    const el = gl.domElement
    const d = drag.current
    const down = (e) => {
      d.active = true
      d.lastX = e.clientX
      d.lastY = e.clientY
    }
    const move = (e) => {
      if (!d.active) return
      d.velX = (e.clientX - d.lastX) * 0.0035
      d.tiltX = THREE.MathUtils.clamp(d.tiltX + (e.clientY - d.lastY) * 0.003, -0.9, 0.9)
      d.lastX = e.clientX
      d.lastY = e.clientY
    }
    const up = () => {
      d.active = false
    }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [gl])

  const lastScroll = useRef(0)

  useFrame(() => {
    const d = drag.current
    if (!group.current) return
    // Scrolling spins the globe — the page feels physically connected to it.
    const s = window.scrollY
    const scrollSpin = (s - lastScroll.current) * 0.0011
    lastScroll.current = s
    group.current.rotation.y += d.velX + scrollSpin
    group.current.rotation.x += (d.tiltX - group.current.rotation.x) * 0.08
    // Ease back toward the idle spin speed when not dragging.
    if (!d.active) d.velX += (0.0016 - d.velX) * 0.02
  })

  return (
    <group ref={group} rotation={[0.25, initialY, 0]}>
      <DotSphere />
      <HomeMarker />
      {ARCS.map((a, i) => (
        <Arc key={a.name} from={[HOME.lat, HOME.lon]} to={a.to} color={a.color} offset={i / ARCS.length} />
      ))}
      {/* atmosphere */}
      <mesh>
        <sphereGeometry args={[R * 1.06, 32, 32]} />
        <meshBasicMaterial
          color="#38e1ff"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

export default function GlobeScene() {
  return (
    <div className="globe-canvas">
      <Canvas dpr={[1, 2]} camera={{ fov: 45, position: [0, 0, 9.6] }} gl={{ antialias: true, alpha: true }}>
        <GlobeRig />
      </Canvas>
    </div>
  )
}
