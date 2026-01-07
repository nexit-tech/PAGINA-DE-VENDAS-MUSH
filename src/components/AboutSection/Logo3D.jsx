import React, { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, OrbitControls, Float, Sparkles, ContactShadows, Environment } from '@react-three/drei';

function MushModel(props) {
  const { scene } = useGLTF('/models/mush-logo.glb');
  const meshRef = useRef();

  return (
    <primitive 
      ref={meshRef}
      object={scene} 
      {...props}
    />
  );
}

const Logo3D = () => {
  return (
    <div className="canvas-container" style={{ width: '100%', height: '100%' }}>
      <Canvas 
        camera={{ position: [0, 1, 6], fov: 50 }} 
        dpr={[1, 2]} 
        gl={{ antialias: true, alpha: true }}
      >
        {/* --- ILUMINAÇÃO FORTE (BRANCA) --- */}
        
        {/* Luz Ambiente Geral (Para não ficar nada preto) */}
        <ambientLight intensity={2.5} color="#ffffff" />
        
        {/* Luz Frontal (Holofote) */}
        <directionalLight position={[0, 2, 5]} intensity={3} color="#ffffff" />
        
        {/* Luz Superior */}
        <directionalLight position={[0, 10, 0]} intensity={2} color="#ffffff" />

        {/* Ambiente de reflexo padrão (City é ótimo para metais/cristais) */}
        <Environment preset="city" />

        {/* --- O MODELO --- */}
        <Float 
          speed={2} 
          rotationIntensity={0.2} 
          floatIntensity={0.5} 
          floatingRange={[-0.1, 0.1]}
        >
          {/* Mantido scale 2. Ajuste aqui se precisar maior/menor */}
          <MushModel scale={2} position={[0, -0.8, 0]} /> 
        </Float>

        {/* Partículas sutis */}
        <Sparkles count={25} scale={4} size={3} speed={0.4} opacity={0.4} color="#ff1f48" />
        
        {/* Sombra suave no chão */}
        <ContactShadows resolution={512} scale={10} blur={2} opacity={0.4} far={10} color="#000000" position={[0, -1.5, 0]} />

        {/* --- CONTROLES (TRAVADOS) --- */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          minPolarAngle={Math.PI / 3} 
          maxPolarAngle={Math.PI / 1.5}
          autoRotate={false} /* Garantido que não gira sozinho */
        />
      </Canvas>
    </div>
  );
};

export default Logo3D;