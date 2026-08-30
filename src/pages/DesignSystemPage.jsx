import React from 'react';

export default function DesignSystemPage({ setActiveRoute }) {
  const colorTokens = [
    { name: "Primary (Royal Gold)", hex: "#735c00", bg: "bg-[#735c00]", text: "text-white", desc: "Key branding, gold borders, CTA highlights" },
    { name: "Primary Container", hex: "#d4af37", bg: "bg-[#d4af37]", text: "text-black", desc: "Primary card accents, badge fills" },
    { name: "Secondary (Kerala Green)", hex: "#1b6d24", bg: "bg-[#1b6d24]", text: "text-white", desc: "Success states, plantain leaf motifs" },
    { name: "Secondary Container", hex: "#a0f399", bg: "bg-[#a0f399]", text: "text-black", desc: "Chips & category pill fills" },
    { name: "Tertiary (Royal Blue)", hex: "#415ba4", bg: "bg-[#415ba4]", text: "text-white", desc: "Verified icons, links, secondary badges" },
    { name: "Background (Cream)", hex: "#fff8f0", bg: "bg-[#fff8f0]", text: "text-black border border-gray-300", desc: "Warm Kasavu off-white base layer" },
    { name: "Surface Container", hex: "#f5eddf", bg: "bg-[#f5eddf]", text: "text-black", desc: "Soft tonal layering for cards" },
    { name: "Instagram Gradient", hex: "linear-gradient", bg: "inst-gradient", text: "text-white", desc: "Story rings, trending tags, high-energy accents" }
  ];

  return (
    <div className="bg-background text-on-background min-h-screen py-10 px-margin-mobile md:px-gutter max-w-container-max mx-auto">
      
      {/* Header */}
      <header className="mb-12 border-b border-outline-variant/30 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">
            Specification Doc
          </span>
          <h1 className="font-display-lg text-4xl md:text-5xl text-primary font-bold mt-2">
            Maveli Design System
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Heritage-Modern visual language bridging Kerala Onam heritage & Gen-Z Instagram aesthetics.
          </p>
        </div>

        <button
          onClick={() => setActiveRoute('profile')}
          className="bg-primary text-on-primary font-label-sm text-xs px-5 py-2.5 rounded-full hover:scale-105 transition-transform font-bold"
        >
          View Profile UI →
        </button>
      </header>

      {/* Grid of Sections */}
      <div className="space-y-16">
        
        {/* Colors Palette */}
        <section>
          <h2 className="font-headline-md text-2xl font-bold text-primary mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined">palette</span> Colors & Aesthetics
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {colorTokens.map((token, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                <div>
                  <div className={`h-24 rounded-xl ${token.bg} flex items-end p-3 ${token.text} font-mono font-bold text-xs shadow-inner mb-4`}>
                    {token.hex}
                  </div>
                  <h3 className="font-bold text-base text-on-background">{token.name}</h3>
                  <p className="text-xs text-on-surface-variant mt-1">{token.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="glass-panel rounded-3xl p-8 border border-primary-container/30 shadow-lg">
          <h2 className="font-headline-md text-2xl font-bold text-primary mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined">text_fields</span> Typography Hierarchy
          </h2>

          <div className="space-y-6 divide-y divide-outline-variant/20">
            
            <div className="pt-4">
              <span className="text-xs font-mono text-primary font-bold">Display LG — Playfair Display 64px / Bold</span>
              <h3 className="font-display-lg text-4xl md:text-5xl text-primary font-bold tracking-tight mt-1">
                King Mahabali 👑
              </h3>
            </div>

            <div className="pt-4">
              <span className="text-xs font-mono text-primary font-bold">Headline MD — Playfair Display 32px / SemiBold</span>
              <h4 className="font-headline-md text-2xl text-on-background font-semibold mt-1">
                "Reimagine Mahabali into the Digital Era."
              </h4>
            </div>

            <div className="pt-4">
              <span className="text-xs font-mono text-primary font-bold">Body LG — Inter 18px / Regular</span>
              <p className="font-body-lg text-base text-on-surface-variant mt-1">
                Imagine Maveli as an active Instagram influencer today. Design your unique Maveli Instagram post or reel and build the legend's modern digital identity.
              </p>
            </div>

            <div className="pt-4">
              <span className="text-xs font-mono text-primary font-bold">Insta Brand — Style Script Cursive</span>
              <p className="font-insta-logo text-3xl text-black mt-1">
                Instagram
              </p>
            </div>

          </div>
        </section>

        {/* Component Showcase */}
        <section>
          <h2 className="font-headline-md text-2xl font-bold text-primary mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined">widgets</span> Component Specs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Primary Button */}
            <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base mb-3">Primary Royal Button</h3>
                <p className="text-xs text-on-surface-variant mb-4">Solid Royal Gold with hover scale (1.02) and 300ms transition.</p>
              </div>
              <button className="bg-primary text-on-primary font-label-sm text-xs px-6 py-3 rounded-full hover:scale-105 transition-all shadow-md font-bold">
                PRIMARY ACTION →
              </button>
            </div>

            {/* Glassmorphic Card */}
            <div className="glass-card rounded-[24px] p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base mb-2">Glassmorphism Surface Layer</h3>
                <p className="text-xs text-on-surface-variant">
                  Soft diffused gold shadow, semi-transparent frosted glass (Blur: 12px), 24px corner radius.
                </p>
              </div>
              <div className="mt-4 text-xs font-mono text-primary font-bold">backdrop-filter: blur(12px)</div>
            </div>

            {/* Story Ring */}
            <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-between text-center">
              <div>
                <h3 className="font-bold text-base mb-3">Instagram Story Ring</h3>
                <div className="story-ring w-16 h-16 p-0.5 mx-auto my-2">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center font-bold text-xs text-primary">
                    MAVELI
                  </div>
                </div>
              </div>
              <span className="text-xs text-on-surface-variant">Linear Gradient (45deg Sunset)</span>
            </div>

          </div>
        </section>

      </div>

    </div>
  );
}
