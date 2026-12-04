import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { useAnatomyStore } from '@/store/anatomyStore'

interface PickMemory {
  x: number
  y: number
  key: string
  index: number
  time: number
}

/**
 * Scene-wide picking.
 *
 * A single raycast pass drives hover and selection. Repeated clicks at almost the
 * same point cycle through the overlapping structures under the cursor, which is
 * how nested anatomy (a heart chamber inside the heart, a thalamus behind the
 * cortex) stays reachable without pretending the inner structure is on the
 * surface.
 */
export function Picker() {
  const { camera, gl, scene } = useThree()
  const raycaster = useRef(new THREE.Raycaster())
  const pointer = useRef(new THREE.Vector2())
  const memory = useRef<PickMemory>({ x: 0, y: 0, key: '', index: 0, time: 0 })
  const frame = useRef(0)
  const down = useRef<{ x: number; y: number } | null>(null)

  const hover = useAnatomyStore((state) => state.hover)
  const select = useAnatomyStore((state) => state.select)
  const setPart = useAnatomyStore((state) => state.setPart)

  useEffect(() => {
    const element = gl.domElement

    const setFromEvent = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      pointer.current.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      )
    }

    const pick = (): {
      id: string
      ids: string[]
      parts: Map<string, { name: string; fma: string }>
    } => {
      raycaster.current.setFromCamera(pointer.current, camera)
      const hits = raycaster.current.intersectObjects(scene.children, true)
      const ids: string[] = []
      const parts = new Map<string, { name: string; fma: string }>()
      for (const hit of hits) {
        const userData = hit.object.userData as {
          structureId?: string
          pickable?: boolean
          part?: string
          fma?: string
        }
        if (userData.pickable && userData.structureId) {
          if (userData.part && !parts.has(userData.structureId)) {
            parts.set(userData.structureId, { name: userData.part, fma: userData.fma ?? '' })
          }
          // Skip duplicate geometry belonging to the same structure (a mirrored
          // pair can produce two hits at the midline).
          if (ids[ids.length - 1] !== userData.structureId) ids.push(userData.structureId)
        }
      }
      return { id: ids[0] ?? '', ids, parts }
    }

    const onMove = (event: PointerEvent) => {
      setFromEvent(event)
      if (frame.current) return
      frame.current = requestAnimationFrame(() => {
        frame.current = 0
        const { id } = pick()
        hover(id || null)
        element.style.cursor = id ? 'pointer' : 'grab'
      })
    }

    const onLeave = () => hover(null)

    const onDown = (event: PointerEvent) => {
      down.current = { x: event.clientX, y: event.clientY }
    }

    const onUp = (event: PointerEvent) => {
      const start = down.current
      down.current = null
      if (!start) return
      // A drag is an orbit/pan, not a selection.
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5) return

      setFromEvent(event)
      const { ids, parts } = pick()
      if (ids.length === 0) {
        select(null)
        setPart(null)
        memory.current = { x: 0, y: 0, key: '', index: 0, time: 0 }
        return
      }

      const key = ids.join('|')
      const previous = memory.current
      const sameSpot =
        Math.abs(previous.x - event.clientX) < 6 &&
        Math.abs(previous.y - event.clientY) < 6 &&
        previous.key === key &&
        performance.now() - previous.time < 3000

      const index = sameSpot ? (previous.index + 1) % ids.length : 0
      memory.current = {
        x: event.clientX,
        y: event.clientY,
        key,
        index,
        time: performance.now(),
      }
      select(ids[index])
      setPart(parts.get(ids[index]) ?? null)
    }

    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerleave', onLeave)
    element.addEventListener('pointerdown', onDown)
    element.addEventListener('pointerup', onUp)
    element.addEventListener('pointercancel', onDown)

    return () => {
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', onLeave)
      element.removeEventListener('pointerdown', onDown)
      element.removeEventListener('pointerup', onUp)
      element.removeEventListener('pointercancel', onDown)
      if (frame.current) cancelAnimationFrame(frame.current)
    }
  }, [camera, gl, scene, hover, select, setPart])

  return null
}
