"use client"

import { useEffect, useRef, useState } from "react"
import createGlobe, { type COBEOptions } from "cobe"
import { useMotionValue, useSpring } from "motion/react"

import { cn } from "@/lib/utils"

const MOVEMENT_DAMPING = 1400

const GLOBE_CONFIG: COBEOptions = {
    width: 800,
    height: 800,
    onRender: () => { },
    devicePixelRatio: 2,
    phi: 0,
    theta: 0.3,
    dark: 0,
    diffuse: 0.4,
    mapSamples: 16000,
    mapBrightness: 1.2,
    baseColor: [1, 1, 1],
    markerColor: [251 / 255, 100 / 255, 21 / 255],
    glowColor: [1, 1, 1],
    markers: [
        { location: [14.5995, 120.9842], size: 0.03 },
        { location: [19.076, 72.8777], size: 0.1 },
        { location: [23.8103, 90.4125], size: 0.05 },
        { location: [30.0444, 31.2357], size: 0.07 },
        { location: [39.9042, 116.4074], size: 0.08 },
        { location: [-23.5505, -46.6333], size: 0.1 },
        { location: [19.4326, -99.1332], size: 0.1 },
        { location: [40.7128, -74.006], size: 0.1 },
        { location: [34.6937, 135.5022], size: 0.05 },
        { location: [41.0082, 28.9784], size: 0.06 },
        { location: [51.5074, -0.1278], size: 0.08 }, // London
        { location: [48.8566, 2.3522], size: 0.05 },  // Paris
        { location: [52.5200, 13.4050], size: 0.04 }, // Berlin
        { location: [35.6762, 139.6503], size: 0.1 }, // Tokyo
        { location: [22.3193, 114.1694], size: 0.07 }, // Hong Kong
        { location: [1.3521, 103.8198], size: 0.08 }, // Singapore
        { location: [-33.8688, 151.2093], size: 0.06 }, // Sydney
        { location: [37.7749, -122.4194], size: 0.1 }, // San Francisco
        { location: [47.6062, -122.3321], size: 0.05 }, // Seattle
        { location: [34.0522, -118.2437], size: 0.06 }, // Los Angeles
        { location: [41.8781, -87.6298], size: 0.05 }, // Chicago
        { location: [25.7617, -80.1918], size: 0.04 }, // Miami
        { location: [-34.6037, -58.3816], size: 0.06 }, // Buenos Aires
        { location: [4.7110, -74.0721], size: 0.04 }, // Bogota
        { location: [-33.9249, 18.4241], size: 0.05 }, // Cape Town
        { location: [25.2048, 55.2708], size: 0.06 }, // Dubai
        { location: [55.7558, 37.6173], size: 0.05 }, // Moscow
    ],
}

export function Globe({
    className,
    config = GLOBE_CONFIG,
}: {
    className?: string
    config?: COBEOptions
}) {
    const phi = useRef(0)
    const width = useRef(0)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const pointerInteracting = useRef<number | null>(null)
    const pointerInteractionMovement = useRef(0)
    const [isVisible, setIsVisible] = useState(false)
    const [isLoaded, setIsLoaded] = useState(false)

    const r = useMotionValue(0)
    const rs = useSpring(r, {
        mass: 1,
        damping: 30,
        stiffness: 100,
    })

    const updatePointerInteraction = (value: number | null) => {
        pointerInteracting.current = value
        if (canvasRef.current) {
            canvasRef.current.style.cursor = value !== null ? "grabbing" : "grab"
        }
    }

    const updateMovement = (clientX: number) => {
        if (pointerInteracting.current !== null) {
            const delta = clientX - pointerInteracting.current
            pointerInteractionMovement.current = delta
            r.set(r.get() + delta / MOVEMENT_DAMPING)
        }
    }

    useEffect(() => {
        const currentCanvas = canvasRef.current;
        if (!currentCanvas) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry) setIsVisible(entry.isIntersecting);
            },
            { threshold: 0 }
        )
        observer.observe(currentCanvas)
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        if (!isVisible || !canvasRef.current) return

        let globe: any

        const onResize = () => {
            if (canvasRef.current) {
                width.current = canvasRef.current.offsetWidth
            }
        }

        window.addEventListener("resize", onResize)
        onResize()

        globe = createGlobe(canvasRef.current, {
            ...config,
            width: width.current * 2,
            height: width.current * 2,
            onRender: (state) => {
                if (!pointerInteracting.current) phi.current += 0.005
                state.phi = phi.current + rs.get()
                state.width = width.current * 2
                state.height = width.current * 2
            },
        })

        setIsLoaded(true)

        return () => {
            if (globe) globe.destroy()
            window.removeEventListener("resize", onResize)
        }
    }, [isVisible, rs, config])

    return (
        <div
            className={cn(
                "absolute inset-0 mx-auto aspect-[1/1] w-full max-w-[600px]",
                className
            )}
        >
            <canvas
                className={cn(
                    "size-full transition-opacity duration-1000",
                    isLoaded ? "opacity-100" : "opacity-0"
                )}
                ref={canvasRef}
                onPointerDown={(e) => {
                    pointerInteracting.current = e.clientX
                    updatePointerInteraction(e.clientX)
                }}
                onPointerUp={() => updatePointerInteraction(null)}
                onPointerOut={() => updatePointerInteraction(null)}
                onMouseMove={(e) => updateMovement(e.clientX)}
                onTouchMove={(e) =>
                    e.touches[0] && updateMovement(e.touches[0].clientX)
                }
            />
        </div>
    )
}
