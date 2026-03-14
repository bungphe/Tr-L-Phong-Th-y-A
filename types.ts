export enum Gender {
  MALE = 'Nam',
  FEMALE = 'Nữ'
}

export enum NguHanh {
  KIM = 'Kim',
  MOC = 'Mộc',
  THUY = 'Thủy',
  HOA = 'Hỏa',
  THO = 'Thổ'
}

export interface CanChi {
  can: string;
  chi: string;
  name: string;
}

export interface TamTaiResult {
  isTamTai: boolean;
  phase?: 'Nhập' | 'Giữa' | 'Thoát';
  description?: string;
  cycle?: string;
}

export interface ThaiTueResult {
  isThaiTue: boolean;
  type?: 'Trùng Thái Tuế' | 'Xung Thái Tuế' | 'Hại Thái Tuế' | 'Hình Thái Tuế' | 'Phá Thái Tuế';
  description?: string;
}

export interface SaoHanResult {
  sao: string;
  type: 'Tốt' | 'Trung' | 'Xấu';
  description: string;
  age: number;
  remainder: number;
}

export interface HouseYearCheck {
  year: number;
  age: number;
  kimLau: {
    isBad: boolean;
    detail?: string;
  };
  hoangOc: {
    isBad: boolean;
    detail?: string;
  };
  tamTai: {
    isBad: boolean;
    detail?: string;
  };
  isGoodYear: boolean;
  recommendation: string;
}

export interface BatTrachResult {
  quaiNumber: number;
  menh: 'Đông Tứ Mệnh' | 'Tây Tứ Mệnh';
  goodDirections: { name: string; type: string }[];
  badDirections: { name: string; type: string }[];
}

export interface NguHanhResult {
  menh: NguHanh;
  napAm: string;
  colors: {
    good: string[];
    neutral: string[];
    bad: string[];
  };
  materials: string[];
}
