import React, { useState } from 'react';
import ShaderBackground from '../components/ShaderBackground';

export default function ShaderPage({ setActiveRoute }) {
  const [showCode, setShowCode] = useState(false);

  const shaderCode = `// WebGL Fragment Shader - Maveli Gold Shimmer
precision highp float;
varying vec2 v_texCoord;
uniform float u_time;
uniform vec2 u_resolution;

void main() {
    vec2 uv = v_texCoord;
    
    // Soft, golden radial gradient
    vec2 center = vec2(0.5, 0.5);
    float d = length(uv - center);
    
    // Animated "shimmer" effect using sine waves
    float shimmer = sin(uv.x * 10.0 + u_time * 0.5) * cos(uv.y * 10.0 + u_time * 0.5) * 0.05;
    
    // Base colors: Cream (#FFF8F0) to Royal Gold (#D4AF37)
    vec3 color1 = vec3(0.99, 0.98, 0.95);
    vec3 color2 = vec3(0.83, 0.69, 0.22);
    
    vec3 finalColor = mix(color1, color2, clamp(d + shimmer, 0.0, 1.0));
    
    // Sunlight rays simulation
    float rays = sin(atan(uv.y - 0.5, uv.x - 0.5) * 8.0 + u_time * 0.2) * 0.02;
    finalColor += rays;
    
    gl_FragColor = vec4(finalColor, 1.0);
}`;

  return (
    <div className="relative w-full h-[calc(100vh-45px)] bg-black overflow-hidden flex flex-col justify-between">
      {/* Fullscreen Shader Background */}
      <ShaderBackground className="absolute inset-0 w-full h-full" />

      {/* Floating Controls Overlay */}
      <div className="relative z-10 p-6 flex justify-between items-start">
        <div className="bg-black/60 backdrop-blur-md text-white p-4 rounded-2xl border border-white/20 shadow-xl max-w-sm">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-amber-400">auto_awesome</span>
            <h2 className="font-bold text-lg">Maveli WebGL Shader</h2>
          </div>
          <p className="text-xs text-gray-300">
            Real-time GLSL fragment shader background generating golden shimmer, radial light gradients, and dynamic sunlight rays.
          </p>
          
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setShowCode(!showCode)}
              className="bg-amber-500 hover:bg-amber-600 text-black font-bold text-xs px-4 py-2 rounded-lg transition-colors"
            >
              {showCode ? 'Hide Shader Code' : 'View GLSL Code'}
            </button>
            <button
              onClick={() => setActiveRoute('profile')}
              className="bg-white/20 hover:bg-white/30 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors"
            >
              Back to Profile
            </button>
          </div>
        </div>
      </div>

      {/* GLSL Code Drawer */}
      {showCode && (
        <div className="relative z-10 p-6 max-w-2xl mx-auto w-full">
          <div className="bg-zinc-950/90 text-amber-300 backdrop-blur-md p-6 rounded-2xl border border-amber-500/30 font-mono text-xs overflow-x-auto shadow-2xl">
            <div className="flex justify-between items-center mb-3 text-gray-400 font-sans text-xs">
              <span>STITCH_SHADER: ANIMATION_1 (Fragment Shader)</span>
              <button onClick={() => setShowCode(false)} className="text-white hover:text-amber-400">
                ✕
              </button>
            </div>
            <pre>{shaderCode}</pre>
          </div>
        </div>
      )}

      {/* Bottom Info Bar */}
      <div className="relative z-10 p-6 flex justify-between items-center text-xs text-white/70 bg-gradient-to-t from-black/80 to-transparent">
        <span>Move mouse across screen to interact with resolution coordinates</span>
        <span>Render Engine: WebGL 1.0 High-p Precision</span>
      </div>
    </div>
  );
}
