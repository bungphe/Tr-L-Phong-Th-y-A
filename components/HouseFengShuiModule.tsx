import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Gender, NguHanhResult, BatTrachResult, HouseYearCheck } from '../types';
import { getCanChi, checkHouseYear, getNguHanhInfo, getBatTrachInfo } from '../utils/fengShuiLogic';
import { Home, Compass, Palette, Check, X, ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';

const HouseFengShuiModule: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [birthYear, setBirthYear] = useState<number | ''>('');
  const [gender, setGender] = useState<Gender>(Gender.MALE);
  const [targetYear, setTargetYear] = useState<number>(currentYear);

  const [analysis, setAnalysis] = useState<{
    yearCheck: HouseYearCheck;
    nguHanh: NguHanhResult;
    batTrach: BatTrachResult;
    forecast: HouseYearCheck[];
    canChi: string;
  } | null>(null);

  const handleAnalyze = () => {
    if (!birthYear) return;

    const yearCheck = checkHouseYear(birthYear, targetYear);
    const nguHanh = getNguHanhInfo(birthYear);
    const batTrach = getBatTrachInfo(birthYear, gender);
    const canChi = getCanChi(birthYear).name;

    // Forecast next 10 years
    const forecast: HouseYearCheck[] = [];
    for (let i = 0; i < 5; i++) {
        forecast.push(checkHouseYear(birthYear, currentYear + i));
    }

    setAnalysis({
      yearCheck,
      nguHanh,
      batTrach,
      forecast,
      canChi
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
       <Card title="Thông tin gia chủ">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">Năm sinh gia chủ (Âm lịch)</label>
            <input
              type="number"
              value={birthYear}
              onChange={(e) => setBirthYear(e.target.value ? parseInt(e.target.value) : '')}
              placeholder="VD: 1985"
              className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">Giới tính</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
              className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-emerald-500"
            >
              <option value={Gender.MALE}>Nam</option>
              <option value={Gender.FEMALE}>Nữ</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">Năm dự kiến làm nhà</label>
            <input
              type="number"
              value={targetYear}
              onChange={(e) => setTargetYear(parseInt(e.target.value))}
              className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <Button variant="secondary" onClick={handleAnalyze} disabled={!birthYear}>
            Xem Phong Thủy
          </Button>
        </div>
      </Card>

      {analysis && (
        <div className="space-y-8">
            {/* Header Result */}
            <div className="bg-slate-800 text-white p-6 rounded-xl shadow-lg">
                <h2 className="text-xl font-bold mb-1">Gia chủ tuổi {analysis.canChi}</h2>
                <p className="text-slate-300">Dự kiến xây nhà năm {targetYear} ({getCanChi(targetYear).name}) — {analysis.yearCheck.age} tuổi mụ</p>
                <div className={`mt-4 inline-block px-4 py-2 rounded-lg font-bold text-lg ${analysis.yearCheck.isGoodYear ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>
                    {analysis.yearCheck.isGoodYear ? '✅ CÓ THỂ LÀM NHÀ' : '❌ KHÔNG NÊN LÀM NHÀ'}
                </div>
                {!analysis.yearCheck.isGoodYear && (
                    <p className="mt-2 text-sm text-red-200">{analysis.yearCheck.recommendation}</p>
                )}
            </div>

            {/* Detailed Check */}
            <Card title="🏗️ Kiểm tra hạn làm nhà" className="border-t-4 border-t-blue-500">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-sm uppercase text-slate-500">
                                <th className="p-4">Tiêu chí</th>
                                <th className="p-4">Trạng thái</th>
                                <th className="p-4">Chi tiết</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-slate-100">
                                <td className="p-4 font-medium">Kim Lâu</td>
                                <td className="p-4">
                                    {analysis.yearCheck.kimLau.isBad 
                                        ? <span className="text-red-600 font-bold flex items-center gap-1"><X size={18}/> Phạm</span> 
                                        : <span className="text-emerald-600 font-bold flex items-center gap-1"><Check size={18}/> Tốt</span>}
                                </td>
                                <td className="p-4 text-slate-600">{analysis.yearCheck.kimLau.isBad ? analysis.yearCheck.kimLau.detail : 'Không phạm Kim Lâu'}</td>
                            </tr>
                            <tr className="border-b border-slate-100">
                                <td className="p-4 font-medium">Hoang Ốc</td>
                                <td className="p-4">
                                    {analysis.yearCheck.hoangOc.isBad 
                                        ? <span className="text-red-600 font-bold flex items-center gap-1"><X size={18}/> Phạm</span> 
                                        : <span className="text-emerald-600 font-bold flex items-center gap-1"><Check size={18}/> Tốt</span>}
                                </td>
                                <td className="p-4 text-slate-600">{analysis.yearCheck.hoangOc.isBad ? analysis.yearCheck.hoangOc.detail : 'Không phạm Hoang Ốc'}</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-medium">Tam Tai</td>
                                <td className="p-4">
                                    {analysis.yearCheck.tamTai.isBad 
                                        ? <span className="text-red-600 font-bold flex items-center gap-1"><X size={18}/> Phạm</span> 
                                        : <span className="text-emerald-600 font-bold flex items-center gap-1"><Check size={18}/> Tốt</span>}
                                </td>
                                <td className="p-4 text-slate-600">{analysis.yearCheck.tamTai.isBad ? `Phạm Tam Tai (${analysis.yearCheck.tamTai.detail})` : 'Không phạm Tam Tai'}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </Card>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Bat Trach (Directions) */}
                <Card title="🧭 Hướng nhà theo Bát Trạch" className="border-t-4 border-t-indigo-500">
                     <div className="mb-4">
                        <p className="text-slate-600">Quái số: <strong>{analysis.batTrach.quaiNumber}</strong></p>
                        <p className="text-lg font-bold text-indigo-700">{analysis.batTrach.menh}</p>
                     </div>
                     
                     <div className="space-y-4">
                        <div>
                            <h4 className="font-semibold text-emerald-700 mb-2 flex items-center gap-2"><CheckCircle size={16}/> Hướng Cát (Tốt)</h4>
                            <ul className="grid grid-cols-2 gap-2">
                                {analysis.batTrach.goodDirections.map((d, idx) => (
                                    <li key={idx} className="bg-emerald-50 text-emerald-800 px-3 py-2 rounded text-sm border border-emerald-100">
                                        <strong>{d.name}</strong> <span className="text-xs block opacity-75">{d.type}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-red-700 mb-2 flex items-center gap-2"><AlertTriangle size={16} className="text-red-500"/> Hướng Hung (Xấu)</h4>
                            <ul className="grid grid-cols-2 gap-2">
                                {analysis.batTrach.badDirections.map((d, idx) => (
                                    <li key={idx} className="bg-red-50 text-red-800 px-3 py-2 rounded text-sm border border-red-100">
                                        <strong>{d.name}</strong> <span className="text-xs block opacity-75">{d.type}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                     </div>
                </Card>

                {/* Ngu Hanh (Colors) */}
                <Card title="🎨 Màu sắc & Vật liệu (Ngũ Hành)" className="border-t-4 border-t-teal-500">
                    <div className="mb-4">
                        <p className="text-slate-600">Mệnh: <strong className="text-lg text-teal-700">{analysis.nguHanh.menh}</strong> ({analysis.nguHanh.napAm})</p>
                    </div>

                    <div className="space-y-4">
                        <div className="p-3 bg-slate-50 rounded-lg">
                             <span className="text-sm font-bold text-slate-500 uppercase tracking-wider block mb-1">Màu Tương Sinh (Tốt nhất)</span>
                             <div className="flex flex-wrap gap-2">
                                {analysis.nguHanh.colors.good.map(c => (
                                    <span key={c} className="px-2 py-1 bg-white border border-slate-200 shadow-sm rounded text-slate-700 font-medium text-sm">{c}</span>
                                ))}
                             </div>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg">
                             <span className="text-sm font-bold text-slate-500 uppercase tracking-wider block mb-1">Màu Bản Mệnh (Tốt)</span>
                             <div className="flex flex-wrap gap-2">
                                {analysis.nguHanh.colors.neutral.map(c => (
                                    <span key={c} className="px-2 py-1 bg-white border border-slate-200 shadow-sm rounded text-slate-700 font-medium text-sm">{c}</span>
                                ))}
                             </div>
                        </div>
                        <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                             <span className="text-sm font-bold text-red-500 uppercase tracking-wider block mb-1">Màu Kỵ (Tránh)</span>
                             <div className="flex flex-wrap gap-2">
                                {analysis.nguHanh.colors.bad.map(c => (
                                    <span key={c} className="px-2 py-1 bg-white border border-red-100 text-red-700 font-medium text-sm">{c}</span>
                                ))}
                             </div>
                        </div>

                         <div className="mt-4">
                             <h4 className="font-semibold text-slate-700 mb-2">Vật liệu khuyên dùng:</h4>
                             <p className="text-sm text-slate-600 leading-relaxed">
                                {analysis.nguHanh.materials.join(', ')}.
                             </p>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Forecast */}
            <Card title="📅 Dự báo 5 năm tới" className="border-t-4 border-t-yellow-500">
                 <div className="space-y-3">
                    {analysis.forecast.map((f) => (
                        <div key={f.year} className="flex items-center justify-between p-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                             <div className="flex items-center gap-4">
                                <div className="text-lg font-bold w-16">{f.year}</div>
                                <div className="text-sm text-slate-500">{getCanChi(f.year).name}</div>
                             </div>
                             <div className="flex-1 px-4 text-right">
                                {f.isGoodYear ? (
                                    <span className="inline-flex items-center text-emerald-600 font-bold text-sm">
                                        <CheckCircle size={16} className="mr-1"/> Tốt
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center text-red-500 text-sm">
                                        <X size={16} className="mr-1"/> Phạm: {f.kimLau.isBad && 'Kim Lâu, '}{f.hoangOc.isBad && 'Hoang Ốc, '}{f.tamTai.isBad && 'Tam Tai'}
                                    </span>
                                )}
                             </div>
                        </div>
                    ))}
                 </div>
                 <div className="mt-4 p-4 bg-yellow-50 text-yellow-800 text-sm rounded-lg border border-yellow-200">
                    <strong>Gợi ý:</strong> Nếu năm dự kiến không tốt, hãy xem xét các năm được đánh dấu "Tốt" trong bảng trên hoặc thực hiện thủ tục mượn tuổi.
                 </div>
            </Card>

        </div>
      )}
    </div>
  );
};

export default HouseFengShuiModule;