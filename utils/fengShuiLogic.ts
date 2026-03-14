import { CAN, CHI, NAP_AM_INDEX_TO_ELEMENT, NAP_AM_NAMES, BAT_TRACH_DIRECTIONS, SAO_HAN_DATA } from '../constants';
import { CanChi, TamTaiResult, ThaiTueResult, HouseYearCheck, Gender, NguHanh, BatTrachResult, NguHanhResult, SaoHanResult } from '../types';

// --- Basic Helpers ---

export const getCanChi = (year: number): CanChi => {
  const canIndex = year % 10;
  const chiIndex = year % 12;
  return {
    can: CAN[canIndex],
    chi: CHI[chiIndex],
    name: `${CAN[canIndex]} ${CHI[chiIndex]}`
  };
};

export const getChiSinh = (year: number) => year % 12;

// --- Module 1: Tam Tai, Thai Tue & Sao Han ---

export const getTamHopGroup = (chiSinh: number): { name: string; element: string; group: number[] } => {
  // 0:Than, 4:Ty, 8:Thin (Thuy)
  if ([0, 4, 8].includes(chiSinh)) return { name: 'Thân - Tý - Thìn', element: 'Thủy', group: [0, 4, 8] };
  // 9:Ty, 1:Dau, 5:Suu (Kim)
  if ([9, 1, 5].includes(chiSinh)) return { name: 'Tỵ - Dậu - Sửu', element: 'Kim', group: [9, 1, 5] };
  // 6:Dan, 10:Ngo, 2:Tuat (Hoa)
  if ([6, 10, 2].includes(chiSinh)) return { name: 'Dần - Ngọ - Tuất', element: 'Hỏa', group: [6, 10, 2] };
  // 3:Hoi, 7:Mao, 11:Mui (Moc)
  if ([3, 7, 11].includes(chiSinh)) return { name: 'Hợi - Mão - Mùi', element: 'Mộc', group: [3, 7, 11] };
  
  return { name: 'Unknown', element: 'Unknown', group: [] };
};

export const getTamTaiStatus = (birthYear: number, currentYear: number): TamTaiResult => {
  const chiSinh = getChiSinh(birthYear);
  const chiNam = getChiSinh(currentYear);
  
  let isTamTai = false;
  let phase: 'Nhập' | 'Giữa' | 'Thoát' | undefined;
  let cycle = '';

  if ([0, 4, 8].includes(chiSinh)) { // Than Ty Thin
     if ([6, 7, 8].includes(chiNam)) {
        isTamTai = true;
        if (chiNam === 6) phase = 'Nhập'; // Dan
        if (chiNam === 7) phase = 'Giữa'; // Mao
        if (chiNam === 8) phase = 'Thoát'; // Thin
        cycle = 'Dần → Mão → Thìn';
     }
  } else if ([9, 1, 5].includes(chiSinh)) { // Ty Dau Suu
    if ([0, 1, 2].includes(chiNam)) {
        isTamTai = true;
        if (chiNam === 0) phase = 'Nhập'; // Than
        if (chiNam === 1) phase = 'Giữa'; // Dau
        if (chiNam === 2) phase = 'Thoát'; // Tuat
        cycle = 'Thân → Dậu → Tuất';
     }
  } else if ([6, 10, 2].includes(chiSinh)) { // Dan Ngo Tuat
    if ([3, 4, 5].includes(chiNam)) {
        isTamTai = true;
        if (chiNam === 3) phase = 'Nhập'; // Hoi
        if (chiNam === 4) phase = 'Giữa'; // Ty (Rat)
        if (chiNam === 5) phase = 'Thoát'; // Suu
        cycle = 'Hợi → Tý → Sửu';
    }
  } else if ([3, 7, 11].includes(chiSinh)) { // Hoi Mao Mui
    if ([9, 10, 11].includes(chiNam)) {
        isTamTai = true;
        if (chiNam === 9) phase = 'Nhập'; // Ty (Snake)
        if (chiNam === 10) phase = 'Giữa'; // Ngo
        if (chiNam === 11) phase = 'Thoát'; // Mui
        cycle = 'Tỵ → Ngọ → Mùi';
    }
  }

  let description = '';
  if (isTamTai) {
    if (phase === 'Nhập') description = 'Năm đầu Tam Tai. Hạn chế khởi sự lớn, tránh tin người thái quá.';
    if (phase === 'Giữa') description = 'Năm giữa Tam Tai (nặng nhất). Cẩn trọng tiền bạc, thị phi, đi lại.';
    if (phase === 'Thoát') description = 'Năm cuối Tam Tai. Mọi việc dần ổn định, nhưng chưa nên vội vàng.';
  }

  return { isTamTai, phase, description, cycle };
};

export const getThaiTueStatus = (birthYear: number, currentYear: number): ThaiTueResult => {
  const chiSinh = getChiSinh(birthYear);
  const chiNam = getChiSinh(currentYear);
  
  if (chiSinh === chiNam) {
    return { isThaiTue: true, type: 'Trùng Thái Tuế', description: 'Năm tuổi. Dễ gặp chuyện buồn phiền, bất an, sức khỏe kém.' };
  }
  
  if ((chiSinh + 6) % 12 === chiNam) {
    return { isThaiTue: true, type: 'Xung Thái Tuế', description: 'Lục xung. Chống đối, thay đổi, biến động lớn (nhà cửa, công việc).' };
  }

  // Luc Hai pairs
  const lucHaiPairs = [
    [4, 11], // Ty - Mui
    [5, 10], // Suu - Ngo
    [6, 9],  // Dan - Ty (Snake)
    [7, 8],  // Mao - Thin
    [0, 3],  // Than - Hoi
    [1, 2]   // Dau - Tuat
  ];

  for (const pair of lucHaiPairs) {
    if ((chiSinh === pair[0] && chiNam === pair[1]) || (chiSinh === pair[1] && chiNam === pair[0])) {
      return { isThaiTue: true, type: 'Hại Thái Tuế', description: 'Lục hại. Dễ bị tiểu nhân quấy phá, tranh chấp, bệnh tật.' };
    }
  }

  return { isThaiTue: false };
};

export const getSaoHan = (birthYear: number, currentYear: number, gender: Gender): SaoHanResult => {
  const age = currentYear - birthYear + 1;
  let rem = age % 9;
  if (rem === 0) rem = 9;

  const data = SAO_HAN_DATA[rem];
  const saoName = gender === Gender.MALE ? data.nam : data.nu;
  
  // Note: The prompt table implies the 'type' is generally tied to the row (index)
  // but we should verify the specific star quality.
  // 1: Thai Duong (Good), Thai Am (Good) -> Tốt
  // ...
  // 7: Ke Do (Bad), La Hau (Bad) -> Xấu
  // 8: La Hau (Bad), Ke Do (Bad) -> Xấu
  // Since SAO_HAN_DATA has a single 'type' field, it assumes symmetry in Good/Bad quality for that remainder index.
  // Looking at the prompt table:
  // 1-3: Good
  // 4-5: Neutral
  // 6-8: Bad
  // 9: Neutral
  // This matches SAO_HAN_DATA structure perfectly.

  return {
    sao: saoName,
    type: data.type,
    description: data.type === 'Tốt' ? 'Sao tốt chiếu mệnh.' : (data.type === 'Xấu' ? 'Sao xấu chiếu mệnh, cần đề phòng.' : 'Sao trung tính.'),
    age,
    remainder: rem
  };
};

// --- Module 2: House Feng Shui ---

export const calculateKimLau = (age: number): { isBad: boolean; detail?: string } => {
  const rem = age % 9;
  if (rem === 1) return { isBad: true, detail: 'Kim Lâu THÂN (Hại bản thân)' };
  if (rem === 3) return { isBad: true, detail: 'Kim Lâu THÊ (Hại vợ)' };
  if (rem === 6) return { isBad: true, detail: 'Kim Lâu TỬ (Hại con)' };
  if (rem === 8) return { isBad: true, detail: 'Kim Lâu SÚC (Hại vật nuôi/kinh tế)' };
  return { isBad: false };
};

export const calculateHoangOc = (age: number): { isBad: boolean; detail?: string } => {
  const rem = age % 9;
  if (rem === 3) return { isBad: true, detail: 'Tam Địa Sát (Phạm Hoang Ốc)' };
  if (rem === 6) return { isBad: true, detail: 'Lục Hoang Ốc (Phạm Hoang Ốc)' };
  if (rem === 0) return { isBad: true, detail: 'Cửu Thổ Quỷ (Phạm Hoang Ốc)' }; // Using school of 3,6,0 as instructed
  return { isBad: false };
};

export const checkHouseYear = (birthYear: number, checkYear: number): HouseYearCheck => {
  const age = checkYear - birthYear + 1;
  const kimLau = calculateKimLau(age);
  const hoangOc = calculateHoangOc(age);
  const tamTai = getTamTaiStatus(birthYear, checkYear);

  const isGoodYear = !kimLau.isBad && !hoangOc.isBad && !tamTai.isTamTai;
  
  let recommendation = '';
  if (isGoodYear) {
    recommendation = 'Năm rất tốt để xây sửa nhà.';
  } else {
    const bads = [];
    if (kimLau.isBad) bads.push('Kim Lâu');
    if (hoangOc.isBad) bads.push('Hoang Ốc');
    if (tamTai.isTamTai) bads.push('Tam Tai');
    recommendation = `Phạm ${bads.join(', ')}. Cân nhắc mượn tuổi nếu bắt buộc làm.`;
  }

  return {
    year: checkYear,
    age,
    kimLau,
    hoangOc,
    tamTai: {
        isBad: tamTai.isTamTai,
        detail: tamTai.isTamTai ? tamTai.phase : undefined
    },
    isGoodYear,
    recommendation
  };
};

export const getQuaiNumber = (birthYear: number, gender: Gender): number => {
  const last2 = birthYear % 100;
  let quai = 0;

  if (gender === Gender.MALE) {
    if (birthYear < 2000) {
      quai = (10 - (last2 % 9)) % 9;
      if (quai === 0) quai = 9;
    } else {
      quai = (9 - (last2 % 9)) % 9;
      if (quai === 0) quai = 9;
    }
    // Special handling for Quai 5 Male -> 2
    if (quai === 5) quai = 2;
  } else {
    if (birthYear < 2000) {
      quai = ((last2 % 9) + 5) % 9;
      if (quai === 0) quai = 8;
    } else {
      quai = ((last2 % 9) + 6) % 9;
      if (quai === 0) quai = 8;
    }
    // Special handling for Quai 5 Female -> 8
    if (quai === 5) quai = 8;
  }
  return quai;
};

export const getBatTrachInfo = (birthYear: number, gender: Gender): BatTrachResult => {
  const quai = getQuaiNumber(birthYear, gender);
  const isDongTuMenh = [1, 3, 4, 9].includes(quai);
  
  // Need to satisfy TypeScript indexing
  const directions = BAT_TRACH_DIRECTIONS[quai as keyof typeof BAT_TRACH_DIRECTIONS];

  return {
    quaiNumber: quai,
    menh: isDongTuMenh ? 'Đông Tứ Mệnh' : 'Tây Tứ Mệnh',
    goodDirections: directions.good,
    badDirections: directions.bad
  };
};

export const getNguHanhInfo = (birthYear: number): NguHanhResult => {
  // ((Year - 4) % 60) / 2
  // Need to handle negative mod if calculating for BC, but assuming AD for this app
  const index = Math.floor(((birthYear - 4) % 60) / 2);
  const element = NAP_AM_INDEX_TO_ELEMENT[index];
  const napAm = NAP_AM_NAMES[index];

  let colors = {
    good: [] as string[],
    neutral: [] as string[],
    bad: [] as string[]
  };
  let materials: string[] = [];

  switch (element) {
    case NguHanh.KIM:
      colors.good = ['Vàng đất', 'Nâu', 'Be'];
      colors.neutral = ['Trắng', 'Bạc', 'Xám'];
      colors.bad = ['Đỏ', 'Hồng', 'Tím', 'Cam'];
      materials = ['Kim loại (thép, inox)', 'Đá granite trắng/xám', 'Kính', 'Gương'];
      break;
    case NguHanh.MOC:
      colors.good = ['Xanh dương', 'Đen'];
      colors.neutral = ['Xanh lá cây'];
      colors.bad = ['Trắng', 'Bạc', 'Vàng ánh kim'];
      materials = ['Gỗ tự nhiên', 'Tre', 'Nứa', 'Vật liệu từ thực vật', 'Vải'];
      break;
    case NguHanh.THUY:
      colors.good = ['Trắng', 'Bạc', 'Xám'];
      colors.neutral = ['Xanh dương', 'Đen'];
      colors.bad = ['Vàng', 'Nâu đất'];
      materials = ['Kính', 'Thủy tinh', 'Hồ nước', 'Kim loại', 'Đài phun nước'];
      break;
    case NguHanh.HOA:
      colors.good = ['Xanh lá cây'];
      colors.neutral = ['Đỏ', 'Hồng', 'Cam', 'Tím'];
      colors.bad = ['Đen', 'Xanh dương'];
      materials = ['Gạch đỏ', 'Ngói đỏ', 'Đá nhân tạo màu ấm', 'Đèn trang trí', 'Nhựa cao cấp'];
      break;
    case NguHanh.THO:
      colors.good = ['Đỏ', 'Hồng', 'Cam', 'Tím'];
      colors.neutral = ['Vàng', 'Nâu', 'Be'];
      colors.bad = ['Xanh lá cây'];
      materials = ['Gạch', 'Gốm sứ', 'Đá tự nhiên', 'Bê tông', 'Đất nung'];
      break;
  }

  return {
    menh: element,
    napAm,
    colors,
    materials
  };
};
