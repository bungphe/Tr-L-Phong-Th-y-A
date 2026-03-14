import { NguHanh } from './types';

export const CAN = ['Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ'];
export const CHI = ['Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi'];

// Chi Index based on "year % 12" logic from prompt:
// 0: Thân, 1: Dậu, ..., 4: Tý, ..., 11: Mùi
// This matches standard calculation: 1980 (Canh Than) % 12 = 0.

export const NAP_AM_INDEX_TO_ELEMENT = [
  /* 0  */ NguHanh.KIM,  // Hai Trung Kim
  /* 1  */ NguHanh.HOA,  // Lu Trung Hoa
  /* 2  */ NguHanh.MOC,  // Dai Lam Moc
  /* 3  */ NguHanh.THO,  // Lo Bang Tho
  /* 4  */ NguHanh.KIM,  // Kiem Phong Kim
  /* 5  */ NguHanh.HOA,  // Son Dau Hoa
  /* 6  */ NguHanh.THUY, // Gian Ha Thuy
  /* 7  */ NguHanh.THO,  // Thanh Dau Tho
  /* 8  */ NguHanh.KIM,  // Bach Lap Kim
  /* 9  */ NguHanh.MOC,  // Duong Lieu Moc
  /* 10 */ NguHanh.THUY, // Tuyen Trung Thuy
  /* 11 */ NguHanh.THO,  // Oc Thuong Tho
  /* 12 */ NguHanh.HOA,  // Tich Lich Hoa
  /* 13 */ NguHanh.MOC,  // Tung Bach Moc
  /* 14 */ NguHanh.THUY, // Truong Luu Thuy
  /* 15 */ NguHanh.KIM,  // Sa Trung Kim
  /* 16 */ NguHanh.HOA,  // Son Ha Hoa
  /* 17 */ NguHanh.MOC,  // Binh Dia Moc
  /* 18 */ NguHanh.THO,  // Bich Thuong Tho
  /* 19 */ NguHanh.KIM,  // Kim Bach Kim
  /* 20 */ NguHanh.HOA,  // Phu Dang Hoa
  /* 21 */ NguHanh.THUY, // Thien Ha Thuy
  /* 22 */ NguHanh.THO,  // Dai Trach Tho
  /* 23 */ NguHanh.KIM,  // Thoa Xuyen Kim
  /* 24 */ NguHanh.MOC,  // Tang Do Moc
  /* 25 */ NguHanh.THUY, // Dai Khe Thuy
  /* 26 */ NguHanh.THO,  // Sa Trung Tho
  /* 27 */ NguHanh.HOA,  // Thien Thuong Hoa
  /* 28 */ NguHanh.MOC,  // Thach Luu Moc
  /* 29 */ NguHanh.THUY  // Dai Hai Thuy
];

export const NAP_AM_NAMES = [
  "Hải Trung Kim", "Lư Trung Hỏa", "Đại Lâm Mộc", "Lộ Bàng Thổ", "Kiếm Phong Kim",
  "Sơn Đầu Hỏa", "Giản Hạ Thủy", "Thành Đầu Thổ", "Bạch Lạp Kim", "Dương Liễu Mộc",
  "Tuyền Trung Thủy", "Ốc Thượng Thổ", "Tích Lịch Hỏa", "Tùng Bách Mộc", "Trường Lưu Thủy",
  "Sa Trung Kim", "Sơn Hạ Hỏa", "Bình Địa Mộc", "Bích Thượng Thổ", "Kim Bạch Kim",
  "Phú Đăng Hỏa", "Thiên Hà Thủy", "Đại Trạch Thổ", "Thoa Xuyến Kim", "Tang Đố Mộc",
  "Đại Khe Thủy", "Sa Trung Thổ", "Thiên Thượng Hỏa", "Thạch Lựu Mộc", "Đại Hải Thủy"
];

export const BAT_TRACH_DIRECTIONS = {
  1: { // Kham (Thuy) -> Dong Tu Menh
    good: [
      { name: 'Đông Nam', type: 'Sinh Khí' },
      { name: 'Đông', type: 'Thiên Y' },
      { name: 'Nam', type: 'Diên Niên' },
      { name: 'Bắc', type: 'Phục Vị' }
    ],
    bad: [
      { name: 'Tây Nam', type: 'Tuyệt Mệnh' },
      { name: 'Đông Bắc', type: 'Ngũ Quỷ' },
      { name: 'Tây Bắc', type: 'Lục Sát' },
      { name: 'Tây', type: 'Họa Hại' }
    ]
  },
  2: { // Khon (Tho) -> Tay Tu Menh
    good: [
      { name: 'Đông Bắc', type: 'Sinh Khí' },
      { name: 'Tây', type: 'Thiên Y' },
      { name: 'Tây Bắc', type: 'Diên Niên' },
      { name: 'Tây Nam', type: 'Phục Vị' }
    ],
    bad: [
      { name: 'Bắc', type: 'Tuyệt Mệnh' },
      { name: 'Đông Nam', type: 'Ngũ Quỷ' },
      { name: 'Nam', type: 'Lục Sát' },
      { name: 'Đông', type: 'Họa Hại' }
    ]
  },
  3: { // Chan (Moc) -> Dong Tu Menh
    good: [
      { name: 'Nam', type: 'Sinh Khí' },
      { name: 'Bắc', type: 'Thiên Y' },
      { name: 'Đông Nam', type: 'Diên Niên' },
      { name: 'Đông', type: 'Phục Vị' }
    ],
    bad: [
      { name: 'Tây', type: 'Tuyệt Mệnh' },
      { name: 'Tây Bắc', type: 'Ngũ Quỷ' },
      { name: 'Đông Bắc', type: 'Lục Sát' },
      { name: 'Tây Nam', type: 'Họa Hại' }
    ]
  },
  4: { // Ton (Moc) -> Dong Tu Menh
    good: [
      { name: 'Bắc', type: 'Sinh Khí' },
      { name: 'Nam', type: 'Thiên Y' },
      { name: 'Đông', type: 'Diên Niên' },
      { name: 'Đông Nam', type: 'Phục Vị' }
    ],
    bad: [
      { name: 'Đông Bắc', type: 'Tuyệt Mệnh' },
      { name: 'Tây Nam', type: 'Ngũ Quỷ' },
      { name: 'Tây', type: 'Lục Sát' },
      { name: 'Tây Bắc', type: 'Họa Hại' }
    ]
  },
  // 5 handled in logic (Male->2, Female->8)
  6: { // Can (Kim) -> Tay Tu Menh
    good: [
      { name: 'Tây', type: 'Sinh Khí' },
      { name: 'Đông Bắc', type: 'Thiên Y' },
      { name: 'Tây Nam', type: 'Diên Niên' },
      { name: 'Tây Bắc', type: 'Phục Vị' }
    ],
    bad: [
      { name: 'Nam', type: 'Tuyệt Mệnh' },
      { name: 'Đông', type: 'Ngũ Quỷ' },
      { name: 'Bắc', type: 'Lục Sát' },
      { name: 'Đông Nam', type: 'Họa Hại' }
    ]
  },
  7: { // Doai (Kim) -> Tay Tu Menh
    good: [
      { name: 'Tây Bắc', type: 'Sinh Khí' },
      { name: 'Tây Nam', type: 'Thiên Y' },
      { name: 'Đông Bắc', type: 'Diên Niên' },
      { name: 'Tây', type: 'Phục Vị' }
    ],
    bad: [
      { name: 'Đông Nam', type: 'Tuyệt Mệnh' },
      { name: 'Bắc', type: 'Ngũ Quỷ' },
      { name: 'Đông', type: 'Lục Sát' },
      { name: 'Nam', type: 'Họa Hại' }
    ]
  },
  8: { // Can (Tho) -> Tay Tu Menh
    good: [
      { name: 'Tây Nam', type: 'Sinh Khí' },
      { name: 'Tây Bắc', type: 'Thiên Y' },
      { name: 'Tây', type: 'Diên Niên' },
      { name: 'Đông Bắc', type: 'Phục Vị' }
    ],
    bad: [
      { name: 'Đông Nam', type: 'Tuyệt Mệnh' },
      { name: 'Đông', type: 'Ngũ Quỷ' },
      { name: 'Nam', type: 'Lục Sát' },
      { name: 'Bắc', type: 'Họa Hại' }
    ]
  },
  9: { // Ly (Hoa) -> Dong Tu Menh
    good: [
      { name: 'Đông', type: 'Sinh Khí' },
      { name: 'Đông Nam', type: 'Thiên Y' },
      { name: 'Bắc', type: 'Diên Niên' },
      { name: 'Nam', type: 'Phục Vị' }
    ],
    bad: [
      { name: 'Tây Bắc', type: 'Tuyệt Mệnh' },
      { name: 'Tây', type: 'Ngũ Quỷ' },
      { name: 'Tây Nam', type: 'Lục Sát' },
      { name: 'Đông Bắc', type: 'Họa Hại' }
    ]
  }
};

export const SAO_HAN_DATA: Record<number, { nam: string; nu: string; type: 'Tốt' | 'Trung' | 'Xấu' }> = {
  1: { nam: 'Thái Dương', nu: 'Thái Âm', type: 'Tốt' },
  2: { nam: 'Thái Âm', nu: 'Thái Dương', type: 'Tốt' },
  3: { nam: 'Mộc Đức', nu: 'Mộc Đức', type: 'Tốt' },
  4: { nam: 'Vân Hán', nu: 'Vân Hán', type: 'Trung' },
  5: { nam: 'Thổ Tú', nu: 'Thổ Tú', type: 'Trung' },
  6: { nam: 'Thái Bạch', nu: 'Thái Bạch', type: 'Xấu' },
  7: { nam: 'Kế Đô', nu: 'La Hầu', type: 'Xấu' },
  8: { nam: 'La Hầu', nu: 'Kế Đô', type: 'Xấu' },
  9: { nam: 'Thủy Diệu', nu: 'Thủy Diệu', type: 'Trung' }
};
