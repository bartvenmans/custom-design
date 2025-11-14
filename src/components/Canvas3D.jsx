import { Suspense, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  OrbitControls,
  Grid,
} from '@react-three/drei';
import PropTypes from 'prop-types';

const CameraRig = ({ resetSignal }) => {
  const { camera, controls } = useThree((state) => ({
    camera: state.camera,
    controls: state.controls,
  }));

  useEffect(() => {
    camera.position.set(0, 1.5, 4);
    camera.lookAt(0, 0, 0);
    if (controls) {
      controls.target.set(0, 0, 0);
      controls.update();
    }
  }, [camera, controls, resetSignal]);

  return null;
};

CameraRig.propTypes = {
  resetSignal: PropTypes.number.isRequired,
};

const Canvas3D = ({ model, resetSignal }) => (
  <div className="canvas3d">
    <Canvas
      shadows
      camera={{ position: [0, 1.5, 4], fov: 45, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <color attach="background" args={['#f3f4f6']} />
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[5, 6, 5]}
          intensity={0.3}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <Grid
          position={[0, -0.001, 0]}
          args={[20, 20]}
          cellSize={0.5}
          cellThickness={0.5}
          cellColor="#d0d5e4"
          sectionSize={4}
          sectionThickness={1}
          sectionColor="#b0b8cf"
          fadeDistance={25}
          fadeStrength={1}
        />
        <ContactShadows
          position={[0, 0, 0]}
          opacity={0.28}
          scale={10}
          blur={0.5}
          far={4}
        />

        {model ? <primitive object={model} /> : null}
        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.08}
          enablePan
          minDistance={1}
          maxDistance={15}
        />
        <CameraRig resetSignal={resetSignal} />
      </Suspense>
    </Canvas>
  </div>
);

Canvas3D.propTypes = {
  model: PropTypes.object,
  resetSignal: PropTypes.number.isRequired,
};

export default Canvas3D;

