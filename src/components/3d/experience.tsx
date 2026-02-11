"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { Suspense } from "react";
import HeroOrb from "./hero-orb";
import Particles from "./particles";

export default function Experience() {
    return (
        <div className="fixed inset-0 -z-10 w-full h-full pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
                dpr={[1, 2]} // Limit pixel ratio for performance
            >
                <Suspense fallback={null}>
                    <fog attach="fog" args={['#0e0e0e', 5, 20]} />
                    <color attach="background" args={['#0e0e0e']} />

                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                    <pointLight position={[-10, -10, -10]} intensity={1} />

                    <Float
                        speed={2}
                        rotationIntensity={0.5}
                        floatIntensity={0.5}
                    >
                        <HeroOrb />
                    </Float>

                    <Particles count={300} />

                    <Environment preset="city" />
                </Suspense>
            </Canvas>
        </div>
    );
}
