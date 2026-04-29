import React from 'react';
import { Leaf, Award, ShieldCheck, Heart } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="bg-stone-50 min-h-screen font-sans text-stone-700">
      
      {/* Page Header */}
      <section 
        className="relative bg-cover bg-center py-24 text-center text-white"
        style={{ backgroundImage: "linear-gradient(rgba(15, 27, 12, 0.7), rgba(15, 27, 12, 0.7)), url('https://images.unsplash.com/photo-1516467500578-f23673239331?auto=format&fit=crop&q=80&w=1200')" }}
      >
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 animate-fade-in">Our Story & Organic Farm</h1>
          <p className="text-base md:text-lg text-emerald-100 max-w-2xl mx-auto leading-relaxed">
            Founded with a simple promise: to bring the purest, unadulterated, farm-fresh A2 dairy directly from our happy cows to your family within hours.
          </p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-emerald-800 font-bold tracking-wider text-xs bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase">THE BACKSTORY</span>
          <h2 className="text-3xl font-serif font-bold text-stone-900 mt-4 mb-4">How FarmFresh Dairy Began</h2>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600 mb-4">
            In 2018, we started with a small herd of 10 indigenous Gir cows. We were frustrated by the highly processed, preservative-laden milk available in supermarkets, which had stripped dairy of its natural nutrition and enzymes. 
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600">
            We decided to return to our roots, establishing an organic pasture where cows graze freely on organic green fodder. Today, we have over 150 pure-bred Gir cows, a state-of-the-art automated milking plant, and a logistics network delivering fresh dairy to thousands of health-conscious families every single morning.
          </p>
        </div>
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1500595044483-cd3c9063c292?auto=format&fit=crop&q=80&w=600" 
            alt="Cows grazing on farm" 
            className="rounded-xl shadow-lg border-2 border-white"
          />
          <div className="absolute -bottom-6 -left-6 bg-emerald-900 text-white p-5 rounded-xl shadow-xl max-w-[180px] text-center border-2 border-white">
            <span className="text-3xl font-extrabold text-amber-400">100%</span>
            <p className="font-bold text-xs mt-1">Chemical-Free Pastures</p>
          </div>
        </div>
      </section>

      {/* The A2 Difference */}
      <section className="py-16 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
          <span className="text-amber-400 font-bold tracking-widest text-sm uppercase">NUTRITION SCIENCE</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">The A2 Beta-Casein Difference</h2>
          <p className="text-emerald-100 mt-2 max-w-2xl mx-auto text-sm sm:text-base">
            Not all milk is created equal. Learn why our pure-bred Indian Gir cows produce the healthiest milk in the world.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-emerald-800/50 backdrop-blur-sm p-6 rounded-xl border border-emerald-700 shadow flex flex-col items-center text-center">
            <div className="p-3 bg-emerald-900 rounded-full text-amber-400 mb-4 border border-emerald-700"><Heart className="h-6 w-6" /></div>
            <h3 className="font-serif font-bold text-lg mb-2">Easy Digestion</h3>
            <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
              A1 milk found in regular packets forms a peptide called BCM-7 during digestion, which causes bloating and discomfort. Pure A2 milk does not produce this peptide, making it exceptionally light and easy on the gut.
            </p>
          </div>

          <div className="bg-emerald-800/50 backdrop-blur-sm p-6 rounded-xl border border-emerald-700 shadow flex flex-col items-center text-center">
            <div className="p-3 bg-emerald-900 rounded-full text-amber-400 mb-4 border border-emerald-700"><Award className="h-6 w-6" /></div>
            <h3 className="font-serif font-bold text-lg mb-2">Immunity Boosting</h3>
            <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
              Our A2 milk contains natural Strontium and Cerebrocides which boost cognitive function and enhance immune systems in growing children. It is naturally enriched with Vitamins A, D, B2, B3, B6, and B12.
            </p>
          </div>

          <div className="bg-emerald-800/50 backdrop-blur-sm p-6 rounded-xl border border-emerald-700 shadow flex flex-col items-center text-center">
            <div className="p-3 bg-emerald-900 rounded-full text-amber-400 mb-4 border border-emerald-700"><ShieldCheck className="h-6 w-6" /></div>
            <h3 className="font-serif font-bold text-lg mb-2">No Toxins, Period</h3>
            <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
              Commercial dairies inject cows with oxytocin to force milk let-down. At FarmFresh, we practice ethical milking - calves are fed first, and no artificial hormones, urea, or detergent are used during production.
            </p>
          </div>
        </div>
      </section>

      {/* Ethical Chain Step-by-Step */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-emerald-800 font-bold tracking-wider text-xs bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase">FARM-TO-TABLE</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mt-4">Our Zero-Contact Milking Process</h2>
          <p className="text-stone-500 mt-2 text-sm sm:text-base">We combine ancient traditional ethics with modern hygienic engineering.</p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-emerald-100 -translate-y-1/2 hidden md:block"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            <div className="bg-white p-6 rounded-xl border shadow-sm text-center flex flex-col items-center">
              <div className="w-12 h-12 bg-emerald-800 text-white rounded-full flex items-center justify-center font-bold font-serif text-lg shadow-md mb-4 border-4 border-emerald-100">1</div>
              <h4 className="font-bold text-slate-800 font-serif mb-1">Ethical Milking</h4>
              <p className="text-xs text-slate-500">Milking begins only after calves have their share. Automated pumps avoid human contact and contamination.</p>
            </div>

            <div className="bg-white p-6 rounded-xl border shadow-sm text-center flex flex-col items-center">
              <div className="w-12 h-12 bg-emerald-800 text-white rounded-full flex items-center justify-center font-bold font-serif text-lg shadow-md mb-4 border-4 border-emerald-100">2</div>
              <h4 className="font-bold text-slate-800 font-serif mb-1">Immediate Chilling</h4>
              <p className="text-xs text-slate-500">Fresh milk at 37°C is immediately passed through heat exchangers and chilled to 4°C within minutes to stop bacterial growth.</p>
            </div>

            <div className="bg-white p-6 rounded-xl border shadow-sm text-center flex flex-col items-center">
              <div className="w-12 h-12 bg-emerald-800 text-white rounded-full flex items-center justify-center font-bold font-serif text-lg shadow-md mb-4 border-4 border-emerald-100">3</div>
              <h4 className="font-bold text-slate-800 font-serif mb-1">Glass Bottling</h4>
              <p className="text-xs text-slate-500">Chilled milk is gravity-fed into sterilized glass bottles. No plastic sachets. Caps are sealed airtight instantly.</p>
            </div>

            <div className="bg-white p-6 rounded-xl border shadow-sm text-center flex flex-col items-center">
              <div className="w-12 h-12 bg-amber-400 text-emerald-950 rounded-full flex items-center justify-center font-bold font-serif text-lg shadow-md mb-4 border-4 border-amber-100 animate-pulse">4</div>
              <h4 className="font-bold text-slate-800 font-serif mb-1">Morning Delivery</h4>
              <p className="text-xs text-slate-500">Stored in refrigerated trucks, milk reaches your doorstep by 7:30 AM, less than 12 hours from milking.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
