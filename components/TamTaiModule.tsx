import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { getCanChi, getTamHopGroup, getTamTaiStatus, getThaiTueStatus, getSaoHan } from '../utils/fengShuiLogic';
import { TamTaiResult, ThaiTueResult, CanChi, SaoHanResult, Gender } from '../types';
import { AlertTriangle, CheckCircle, Info, Calendar, Star } from 'lucide-react';

const TamTaiModule: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [birthYear, setBirthYear] = useState<number | ''>('');
  const [gender, setGender] = useState<Gender>(Gender.MALE);
  const [checkYear, setCheckYear] = useState<number>(currentYear);
  
  const [result, setResult] = useState<{
    birth: CanChi;
    check: CanChi;
    tamHop: { name: string; element: string };
    tamTai: TamTaiResult;
    thaiTue: ThaiTueResult;
    saoHan: SaoHanResult;
  } | null>(null);

  const handleAnalyze = () => {
    if (!birthYear) return;
    
    const birthCanChi = getCanChi(birthYear);
    const checkCanChi = getCanChi(checkYear);
    const tamHop = getTamHopGroup(birthYear % 12);
    const tamTai = getTamTaiStatus(birthYear, checkYear);
    const thaiTue = getThaiTueStatus(birthYear, checkYear);
    const saoHan = getSaoHan(birthYear, checkYear, gender);

    setResult({
      birth: birthCanChi,
      check: checkCanChi,
      tamHop,
      tamTai,
      thaiTue,
      saoHan
    });
  };

  const getGeneralAdvice = (tamTai: TamTaiResult, sao: SaoHanResult) => {
    if (tamTai.isTamTai) {
      if (sao.type === 'Xấu') {
        return "Năm nay bạn vừa phạm Tam Tai, vừa gặp sao xấu chiếu mệnh. Đây là thế cục \"Họa vô đơn chí\", cần hết sức cẩn trọng trong mọi việc, đặc biệt là sức khỏe và tiền bạc. Nên hành thiện tích đức để hóa giải.";
      } else if (sao.type === 'Tốt') {
        return "Mặc dù phạm Tam Tai, nhưng may mắn có sao tốt chiếu mệnh giúp giảm nhẹ phần nào vận hạn. Hãy giữ tâm thái vững vàng, làm việc cẩn thận thì mọi sự sẽ bình an.";
      } else {
        // Sao Trung
        return "Năm nay bạn phạm Tam Tai. Mặc dù sao chiếu mệnh bình hòa nhưng vẫn cần thận trọng trong các quyết định lớn, hạn chế đầu tư mạo hiểm và chú ý giữ gìn sức khỏe.";
      }
    } else {
      if (sao.type === 'Xấu') {
        return "Năm nay không phạm Tam Tai, nhưng có sao xấu chiếu mệnh. Nên đề phòng đau ốm, thị phi, nhưng không cần quá lo lắng vì vận thế chung vẫn ổn định.";
      } else {
        return "Năm nay là một năm khá thuận lợi. Bạn không phạm Tam Tai và sao chiếu mệnh cũng ở mức tốt hoặc trung bình. Hãy tận dụng thời cơ này.";
      }
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <Card title="Thông tin tra cứu">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Năm sinh (Âm lịch)
            </label>
            <input
              type="number"
              value={birthYear}
              onChange={(e) => setBirthYear(e.target.value ? parseInt(e.target.value) : '')}
              placeholder="VD: 1990"
              className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
             <p className="text-xs text-slate-500 flex items-center gap-1">
              <Info size={12} />
              Nếu sinh tháng 1-2 Dương, hãy kiểm tra ngày sinh Âm lịch.
            </p>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Giới tính
            </label>
            <select
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500"
            >
                <option value={Gender.MALE}>Nam</option>
                <option value={Gender.FEMALE}>Nữ</option>
            </select>
            <p className="text-xs text-slate-500">
                Cần thiết để tính Sao Hạn Cửu Diệu.
            </p>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Năm cần xem
            </label>
            <input
              type="number"
              value={checkYear}
              onChange={(e) => setCheckYear(parseInt(e.target.value))}
              className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <Button onClick={handleAnalyze} disabled={!birthYear}>
            Phân Tích Ngay
          </Button>
        </div>
      </Card>

      {result && (
        <div className="space-y-6">
            
          {/* Summary Header */}
          <div className="bg-gradient-to-r from-red-800 to-red-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <p className="opacity-80 text-sm">Gia chủ {gender} tuổi {result.birth.chi}</p>
                <h2 className="text-2xl font-bold">{result.birth.name} ({result.birth.can} {result.birth.chi})</h2>
              </div>
              <div className="text-right">
                <p className="opacity-80 text-sm">Năm kiểm tra</p>
                <h2 className="text-xl font-bold">{result.check.name} ({checkYear})</h2>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/20 text-sm">
                <span className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full">
                    Nhóm Tam Hợp: {result.tamHop.name} ({result.tamHop.element})
                </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* TAM TAI CARD */}
            <Card className="h-full border-t-4 border-t-orange-500">
                <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <Calendar className="text-orange-500" /> Tam Tai
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${result.tamTai.isTamTai ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {result.tamTai.isTamTai ? 'PHẠM' : 'KHÔNG PHẠM'}
                    </span>
                </div>
                
                {result.tamTai.isTamTai ? (
                    <div className="space-y-3">
                        <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                             <p className="font-semibold text-red-800">Giai đoạn: {result.tamTai.phase}</p>
                             <p className="text-sm text-red-700 mt-1">{result.tamTai.description}</p>
                        </div>
                        <p className="text-sm text-slate-600">
                            <strong>Chu kỳ hạn:</strong> {result.tamTai.cycle}
                        </p>
                    </div>
                ) : (
                    <p className="text-slate-600">Năm {checkYear} tuổi {result.birth.name} bình hòa, không phạm Tam Tai.</p>
                )}
            </Card>

            {/* THAI TUE CARD */}
            <Card className="h-full border-t-4 border-t-purple-500">
                <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <AlertTriangle className="text-purple-500" /> Thái Tuế
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${result.thaiTue.isThaiTue ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {result.thaiTue.isThaiTue ? 'PHẠM' : 'KHÔNG PHẠM'}
                    </span>
                </div>

                {result.thaiTue.isThaiTue ? (
                     <div className="space-y-3">
                        <div className="p-3 bg-purple-50 rounded-lg border border-purple-100">
                             <p className="font-semibold text-purple-800">{result.thaiTue.type}</p>
                             <p className="text-sm text-purple-700 mt-1">{result.thaiTue.description}</p>
                        </div>
                    </div>
                ) : (
                    <p className="text-slate-600">Năm {checkYear} không phạm xung khắc Thái Tuế.</p>
                )}
            </Card>

            {/* SAO HAN CARD (NEW) */}
            <Card className="h-full border-t-4 border-t-yellow-500">
                <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <Star className="text-yellow-500" /> Sao Hạn
                    </h3>
                     <span className={`px-3 py-1 rounded-full text-sm font-bold 
                        ${result.saoHan.type === 'Tốt' ? 'bg-emerald-100 text-emerald-700' : 
                          result.saoHan.type === 'Xấu' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {result.saoHan.type}
                    </span>
                </div>
                <div className="space-y-3">
                     <p className="text-2xl font-bold text-slate-800">{result.saoHan.sao}</p>
                     <p className="text-sm text-slate-600">
                        {result.saoHan.age} tuổi mụ (Dư {result.saoHan.remainder})
                     </p>
                     <p className="text-sm text-slate-700 italic border-l-2 border-slate-300 pl-2">
                        "{result.saoHan.description}"
                     </p>
                </div>
            </Card>
          </div>

          <Card title="💡 Đánh giá tổng hợp & Khuyến nghị">
             <div className="prose prose-slate max-w-none text-slate-700">
                <p className="font-medium text-lg text-slate-800">
                    {getGeneralAdvice(result.tamTai, result.saoHan)}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-sm">
                    <ul className="list-disc pl-5 space-y-1">
                         {result.tamTai.isTamTai && (
                            <li><strong>Tam Tai:</strong> Tránh khởi sự lớn, hạn chế đi xa hoặc đầu tư mạo hiểm.</li>
                         )}
                         {result.thaiTue.isThaiTue && (
                            <li><strong>Thái Tuế:</strong> Cẩn trọng lời ăn tiếng nói, tránh tranh chấp pháp lý.</li>
                         )}
                         {result.saoHan.type === 'Xấu' && (
                            <li><strong>Sao Xấu:</strong> Có thể dâng sao giải hạn đầu năm hoặc làm việc thiện để tích đức.</li>
                         )}
                         {!result.tamTai.isTamTai && !result.thaiTue.isThaiTue && result.saoHan.type !== 'Xấu' && (
                             <li>Mọi sự hanh thông, hãy tự tin triển khai các dự định của bản thân.</li>
                         )}
                    </ul>
                </div>

                <p className="mt-4 text-sm text-slate-500 italic border-t pt-2">
                    *Lưu ý: Phong thủy và Sao hạn là yếu tố tham khảo. Sự thành công phần lớn nằm ở nỗ lực, kế hoạch và cách sống của chính bạn.
                </p>
             </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default TamTaiModule;