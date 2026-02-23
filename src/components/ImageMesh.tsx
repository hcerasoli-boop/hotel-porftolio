"use client";
import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

const fragmentShader = `
uniform sampler2D uTexture;
uniform vec2 uMouse;
uniform float uHoverState;
uniform float uTime;
varying vec2 vUv;

void main() {
    vec2 p = vUv;
    vec2 dir = p - uMouse;
    float dist = length(dir);
    
    // Liquid distortion logic based on distance to mouse
    float wave = sin(dist * 10.0 - uTime * 3.0) * 0.05 * uHoverState;
    vec2 displacedUV = p + wave * normalize(dir);
    
    // Film Grain pattern
    float grain = fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) * 0.05;
    
    vec4 texColor = texture2D(uTexture, displacedUV);
    gl_FragColor = texColor + vec4(grain);
}
`;

const vertexShader = `
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

function Scene({ src, alt }: { src: string; alt: string }) {
    const mesh = useRef<THREE.Mesh>(null);
    const material = useRef<THREE.ShaderMaterial>(null);
    const texture = useTexture(src);

    const [hovered, setHover] = useState(false);
    const mouse = useRef({ x: 0, y: 0 });

    const uniforms = useMemo(
        () => ({
            uTexture: { value: texture },
            uMouse: { value: new THREE.Vector2(0.5, 0.5) },
            uHoverState: { value: 0.0 },
            uTime: { value: 0.0 },
        }),
        [texture]
    );

    useFrame((state) => {
        if (material.current) {
            material.current.uniforms.uTime.value = state.clock.elapsedTime;
            // Smoothly interpolate hover state
            material.current.uniforms.uHoverState.value = THREE.MathUtils.lerp(
                material.current.uniforms.uHoverState.value,
                hovered ? 1.0 : 0.0,
                0.1
            );
            material.current.uniforms.uMouse.value.lerp(
                new THREE.Vector2(mouse.current.x, mouse.current.y),
                0.1
            );
        }
    });

    const handlePointerMove = (e: any) => {
        mouse.current = { x: e.uv.x, y: e.uv.y };
    };

    return (
        <mesh
            ref={mesh}
            onPointerOver={() => setHover(true)}
            onPointerOut={() => setHover(false)}
            onPointerMove={handlePointerMove}
        >
            <planeGeometry args={[1, 1, 32, 32]} />
            <shaderMaterial
                ref={material}
                fragmentShader={fragmentShader}
                vertexShader={vertexShader}
                uniforms={uniforms}
            />
        </mesh>
    );
}

export default function ImageMesh({ src, alt, className }: { src: string; alt: string; className?: string }) {
    // Use framer-motion layout to ensure it fits the image's bounding box gracefully
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true }}
            className={`relative overflow-hidden ${className}`}
        >
            <Canvas
                camera={{ position: [0, 0, 0.5] }}
                style={{ width: "100%", height: "100%" }}
                className="w-full h-full"
            >
                <Scene src={src} alt={alt} />
            </Canvas>
        </motion.div>
    );
}
