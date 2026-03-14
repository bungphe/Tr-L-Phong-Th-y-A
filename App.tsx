import React, { useState } from 'react';
import TamTaiModule from './components/TamTaiModule';
import HouseFengShuiModule from './components/HouseFengShuiModule';
import { Compass, Home, Moon } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<'tamtai' | 'house'>('tamtai');

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Hero Header */}
      <header className="bg-red-800 text-white shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 py-8 relative z-10">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4 border-2 border-yellow-400">
               <Compass size={32} className="text-yellow-400" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight mb-2 font-serif text-yellow-50">Trợ Lý Phong Thủy AI</h1>
            <p className="text-red-200 max-w-lg">
              Tra cứu Tam Tai, Thái Tuế và Phong thủy làm nhà chính xác dựa trên Cửu Tinh, Bát Trạch và Ngũ Hành.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 -mt-6 relative z-20">
        
        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-md p-1 mb-8 max-w-md mx-auto flex">
          <button
            onClick={() => setActiveTab('tamtai')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'tamtai' 
                ? 'bg-red-700 text-white shadow-md' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Moon size={18} />
            <span>Xem Tam Tai</span>
          </button>
          <button
            onClick={() => setActiveTab('house')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'house' 
                ? 'bg-emerald-700 text-white shadow-md' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Home size={18} />
            <span>Làm Nhà</span>
          </button>
        </div>

        {/* Dynamic Content */}
        <div className="max-w-4xl mx-auto">
          {activeTab === 'tamtai' ? <TamTaiModule /> : <HouseFengShuiModule />}
        </div>
      </main>
      
      <footer className="text-center text-slate-400 text-sm py-8 mt-12">
        <p>© {new Date().getFullYear()} Trợ Lý Phong Thủy. Thông tin chỉ mang tính chất tham khảo.</p>
      </footer>
    </div>
  );
}

export default App;
