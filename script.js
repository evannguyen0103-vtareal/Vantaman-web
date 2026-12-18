/**
 * Công ty Cổ phần Đầu tư và Quản lý Bất động sản Vạn Tam An
 * Interactive Real Estate Portal - Cao Lãnh, Đồng Tháp
 */

const GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbxv5CuvC55ZAazXf1YC4-Jiy24FIG0Rin4YHyWcKN4mO-9b_afE-aFUUymvV3LH7BA/exec";

const PROPERTIES_CACHE_KEY = 'vta_properties_cache_v1';
const PROPERTY_OWNERS_CACHE_KEY = 'vta_property_owners_cache_v1';
const DELETED_SAMPLES_CACHE_KEY = 'vta_deleted_samples_v1';
const FIRESTORE_PROPERTIES_COLLECTION = 'properties';
const FIRESTORE_PROPERTY_OWNERS_COLLECTION = 'property_owners';
const FIRESTORE_SETTINGS_COLLECTION = 'settings';
const DELETED_SAMPLES_DOC_ID = 'deleted_samples';
const MAX_PROPERTY_IMAGES = 7;
const DEFAULT_PROPERTY_IMAGE = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80';

const PROPERTY_STATUSES = {
  'dang-ban': {
    label: 'Đang bán',
    cardBadgeClass: 'bg-emerald-500/95 text-white border border-emerald-300/60',
    modalBadgeClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/60'
  },
  'da-coc': {
    label: 'Đã cọc',
    cardBadgeClass: 'bg-amber-400/95 text-navy-950 border border-amber-200',
    modalBadgeClass: 'bg-amber-500/20 text-amber-200 border-amber-400/60'
  },
  'da-ban': {
    label: 'Đã bán',
    cardBadgeClass: 'bg-rose-600/95 text-white border border-rose-300/60',
    modalBadgeClass: 'bg-rose-500/20 text-rose-200 border-rose-400/60'
  }
};

const DEFAULT_PROPERTIES = [
  {
    id: 'vta-01',
    title: 'Nhà Phố Thương Mại Shophouse Khu Vincom - Trương Định Trung Tâm',
    type: 'nha-pho',
    typeLabel: 'Nhà phố',
    areaZone: 'Phường 1 - Trung tâm',
    status: 'dang-ban',
    badge: 'Độc quyền',
    priceBillion: 8.6,
    priceText: '8,6 Tỷ VNĐ',
    area: '100 m²',
    dimensions: '5m x 20m',
    direction: 'Đông Nam',
    road: 'Đường nhựa Trương Định 16m, vỉa hè 4m',
    legal: 'Sổ hồng riêng • Hoàn công chuẩn',
    location: 'Đường Trương Định (Khu Vincom), Phường 1, TP. Cao Lãnh, Đồng Tháp',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80',
    description:
      'Nhà phố thương mại 1 trệt 3 lầu nằm ngay lõi trung tâm Phường 1, liền kề Vincom Plaza Cao Lãnh và trụ sở Vạn Tam An. Vị trí đắc địa bậc nhất để mở văn phòng đại diện, showroom, ngân hàng hoặc khai thác cho thuê dòng tiền cao ổn định.',
    createdAt: '2026-10-01T08:00:00Z',
    updatedAt: '2026-11-20T08:00:00Z'
  },
  {
    id: 'vta-02',
    title: 'Đất Nền Mặt Tiền Đường Nguyễn Huệ Trung Tâm TP. Cao Lãnh',
    type: 'dat-nen',
    typeLabel: 'Đất nền',
    areaZone: 'Phường Cao Lãnh',
    status: 'dang-ban',
    badge: 'Nổi bật',
    priceBillion: 5.4,
    priceText: '5,4 Tỷ VNĐ',
    area: '120 m²',
    dimensions: '5m x 24m',
    direction: 'Đông Bắc',
    road: 'Mặt tiền đường Nguyễn Huệ 22m',
    legal: 'Sổ hồng riêng • Thổ cư 100%',
    location: 'Đường Nguyễn Huệ, Phường Cao Lãnh, TP. Cao Lãnh, Đồng Tháp',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
    description:
      'Quỹ đất nền hiếm hoi còn sót lại trên trục đường thương mại Nguyễn Huệ sầm uất. Nền cao ráo bằng mặt lộ, không vướng trụ điện hay cống thoát nước, thích hợp xây dựng nhà phố kết hợp kinh doanh hoặc giữ tài sản tăng giá bền vững.',
    createdAt: '2026-10-02T08:00:00Z',
    updatedAt: '2026-11-19T08:00:00Z'
  },
  {
    id: 'vta-03',
    title: 'Nhà Phố Hiện Đại 1 Trệt 2 Lầu Khu Dân Cư Mỹ Phú An Ninh',
    type: 'nha-pho',
    typeLabel: 'Nhà phố',
    areaZone: 'Phường Mỹ Phú',
    status: 'dang-ban',
    badge: 'Mới đăng',
    priceBillion: 3.85,
    priceText: '3,85 Tỷ VNĐ',
    area: '90 m²',
    dimensions: '4.5m x 20m',
    direction: 'Nam',
    road: 'Đường nội khu KDC Mỹ Phú rộng 12m',
    legal: 'Sổ hồng riêng • Thổ cư 100%',
    location: 'KDC Mỹ Phú, Phường Mỹ Phú, TP. Cao Lãnh, Đồng Tháp',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    description:
      'Nhà mới xây thiết kế tối giản sang trọng với 3 phòng ngủ, 4 WC, phòng thờ và sân đậu ô tô riêng. Chỉ cách Chợ Mỹ Phú và trường học các cấp 3 phút di chuyển, khu dân cư đông đúc, hạ tầng hoàn thiện.',
    createdAt: '2026-10-03T08:00:00Z',
    updatedAt: '2026-11-18T08:00:00Z'
  },
  {
    id: 'vta-04',
    title: 'Đất Nền Khu Dân Cư Hòa Thuận Hạ Tầng Điện Âm Nước Máy',
    type: 'dat-nen',
    typeLabel: 'Đất nền',
    areaZone: 'Phường Hòa Thuận',
    status: 'dang-ban',
    badge: 'Giá tốt',
    priceBillion: 1.65,
    priceText: '1,65 Tỷ VNĐ',
    area: '100 m²',
    dimensions: '5m x 20m',
    direction: 'Tây Nam',
    road: 'Đường nhựa 10m thông thoáng',
    legal: 'Sổ hồng riêng • Xây dựng tự do',
    location: 'KDC Hòa Thuận, Phường Hòa Thuận, TP. Cao Lãnh, Đồng Tháp',
    image: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1000&q=80',
    description:
      'Lô đất nền đẹp khu vực cửa ngõ phía Đông TP. Cao Lãnh, kết nối nhanh trục Quốc lộ 30 và Bệnh viện Đa khoa Đồng Tháp. Phù hợp gia đình trẻ an cư lập nghiệp hoặc nhà đầu tư vốn vừa tầm.',
    createdAt: '2026-10-04T08:00:00Z',
    updatedAt: '2026-11-17T08:00:00Z'
  },
  {
    id: 'vta-05',
    title: 'Đất Vườn Xoài Cát Chu Đang Cho Thu Hoạch Xã Tịnh Thới',
    type: 'dat-vuon',
    typeLabel: 'Đất vườn',
    areaZone: 'Xã Tịnh Thới',
    status: 'dang-ban',
    badge: 'Sinh thái',
    priceBillion: 2.2,
    priceText: '2,2 Tỷ VNĐ',
    area: '1.450 m²',
    dimensions: '25m x 58m',
    direction: 'Đông',
    road: 'Đường đan 4.5m xe tải nhỏ tới vườn',
    legal: 'Sổ hồng riêng • Có 150m² thổ cư',
    location: 'Cù lao Tịnh Thới, Xã Tịnh Thới, TP. Cao Lãnh, Đồng Tháp',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    description:
      'Vườn xoài Cát Chu lâu năm xanh tốt ngay thủ phủ xoài Tịnh Thới, hệ thống tưới tiêu tự động hoàn chỉnh, không khí sông Tiền mát mẻ quanh năm. Cực kỳ lý tưởng để làm nhà vườn nghỉ dưỡng cuối tuần hoặc homestay sinh thái.',
    createdAt: '2026-10-05T08:00:00Z',
    updatedAt: '2026-11-16T08:00:00Z'
  },
  {
    id: 'vta-06',
    title: 'Đất Ruộng Diện Tích Lớn Mặt Tiền Đường Đan Lớn Xã Mỹ Trà',
    type: 'dat-ruong',
    typeLabel: 'Đất ruộng',
    areaZone: 'Xã Mỹ Trà',
    status: 'dang-ban',
    badge: 'Quỹ đất lớn',
    priceBillion: 3.1,
    priceText: '3,1 Tỷ VNĐ',
    area: '4.500 m²',
    dimensions: '45m x 100m',
    direction: 'Bắc',
    road: 'Mặt tiền đường đan 5m cập kênh thủy lợi',
    legal: 'Sổ hồng riêng chính chủ • Đất lúa',
    location: 'Ấp Mỹ An, Xã Mỹ Trà, TP. Cao Lãnh, Đồng Tháp',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80',
    description:
      'Thửa đất ruộng vuông vức diện tích lớn 4,5 công tại xã Mỹ Trà, giao thông thủy bộ thuận tiện, nguồn nước tưới tiêu quanh năm. Thích hợp canh tác nông nghiệp công nghệ cao, lập trang trại hoặc tích sản dài hạn.',
    createdAt: '2026-10-06T08:00:00Z',
    updatedAt: '2026-11-15T08:00:00Z'
  },
  {
    id: 'vta-07',
    title: 'Kho Xưởng Mặt Tiền Quốc Lộ 30 Phường Mỹ Ngãi - Xe Container',
    type: 'kho-xuong',
    typeLabel: 'Kho xưởng',
    areaZone: 'Phường Mỹ Ngãi',
    status: 'dang-ban',
    badge: 'Hiếm có',
    priceBillion: 11.8,
    priceText: '11,8 Tỷ VNĐ',
    area: '1.200 m²',
    dimensions: '24m x 50m',
    direction: 'Tây Bắc',
    road: 'Mặt tiền Quốc lộ 30 rộng 24m không cấm tải',
    legal: 'Sổ hồng riêng • Đất SKC lâu dài',
    location: 'Quốc lộ 30, Phường Mỹ Ngãi, TP. Cao Lãnh, Đồng Tháp',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    description:
      'Kho xưởng xây dựng khung thép tiền chế kiên cố, trạm điện 3 pha riêng, sân bãi xe container quay đầu rộng rãi. Vị trí vàng ngay mặt tiền Quốc lộ 30 thuận tiện trung chuyển hàng hóa nông sản, vật liệu xây dựng đi TP.HCM và các tỉnh ĐBSCL.',
    createdAt: '2026-10-07T08:00:00Z',
    updatedAt: '2026-11-14T08:00:00Z'
  },
  {
    id: 'vta-08',
    title: 'Biệt Thự Mini Sân Vườn 15x40m Không Gian Nghỉ Dưỡng Cao Lãnh',
    type: 'nha-pho',
    typeLabel: 'Nhà phố',
    areaZone: 'Xã Tân Thuận Tây',
    status: 'dang-ban',
    badge: 'Đáng sống',
    priceBillion: 4.95,
    priceText: '4,95 Tỷ VNĐ',
    area: '600 m²',
    dimensions: '15m x 40m',
    direction: 'Đông Nam',
    road: 'Đường nhựa 7m xe hơi ra vào thoải mái',
    legal: 'Sổ hồng riêng • 300m² thổ cư',
    location: 'Xã Tân Thuận Tây (Giáp ranh Huyện Cao Lãnh), TP. Cao Lãnh, Đồng Tháp',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80',
    description:
      'Biệt thự mini mái Nhật 15x40m cực kỳ rộng thoáng, thiết kế phòng khách lớn thông sân vườn, hồ cá cảnh, gara ô tô và vườn cây ăn trái phía sau. Cách cầu Cao Lãnh và trung tâm TP. Cao Lãnh chỉ 8 phút di chuyển.',
    createdAt: '2026-10-08T08:00:00Z',
    updatedAt: '2026-11-13T08:00:00Z'
  }
];

let PROPERTIES = [];

/* =========================================================
   ROLE SYSTEM & PERMISSIONS (BƯỚC 1)
   4 Vai trò:
   - quan_ly: Quản trị viên (Toàn quyền hệ thống, xem thông tin chủ đất)
   - nhan_vien: Nhân viên (Nhập kho, xem thông tin cơ bản)
   - cong_tac_vien: Cộng tác viên (Ký gửi, xem thông tin cơ bản)
   - khach_hang: Khách hàng (Mặc định)
========================================================= */

const ROLES = {
  QUAN_LY: 'quan_ly',
  NHAN_VIEN: 'nhan_vien',
  CONG_TAC_VIEN: 'cong_tac_vien',
  KHACH_HANG: 'khach_hang'
};

const ROLE_LABELS = {
  quan_ly: 'Quản trị viên',
  nhan_vien: 'Nhân viên',
  cong_tac_vien: 'Cộng tác viên',
  khach_hang: 'Khách hàng'
};

const ROLE_BADGE_CLASSES = {
  quan_ly: 'bg-rose-500/20 text-rose-300 border border-rose-500/50',
  nhan_vien: 'bg-blue-500/20 text-blue-300 border border-blue-500/50',
  cong_tac_vien: 'bg-gold-500/20 text-gold-300 border border-gold-400/50',
  khach_hang: 'bg-slate-500/20 text-slate-300 border border-slate-500/40'
};

// UID Firebase chính thức duy nhất được cấp quyền Quản trị viên.
// Tài khoản: trumbds102@gmail.com
// Đồng bộ với firestore.rules — chỉ UID, không dùng email fallback.
const ADMIN_UID = 'Y6VWZCPnpeUpD57SEwXhzz2obYX2';

// Giữ ADMIN_EMAILS chỉ để hiển thị UI / gợi ý nhận diện email trên bảng thành viên
// KHÔNG dùng để cấp quyền quan_ly nữa — quyền chỉ dựa vào ADMIN_UID
const ADMIN_EMAILS = ['trumbds102@gmail.com'];

/**
 * 1. canViewOwnerInfo(role):
 * Chỉ trả về true khi role === 'quan_ly' (chỉ quản lý mới xem SĐT chủ & tên chủ;
 * nhân viên, cộng tác viên, khách hàng chỉ xem thông tin cơ bản).
 */
function canViewOwnerInfo(role) {
  return role === ROLES.QUAN_LY;
}

/**
 * 2. canImportInventory(role):
 * Trả về true khi role === 'quan_ly' || role === 'nhan_vien'.
 */
function canImportInventory(role) {
  return role === ROLES.QUAN_LY || role === ROLES.NHAN_VIEN;
}

/**
 * 3. canSubmitOwnerListing(role, user):
 * Trả về true khi đã đăng nhập (Boolean(user)).
 */
function canSubmitOwnerListing(role, user) {
  return Boolean(user);
}

/**
 * 4. canManageArticles(role):
 * Chỉ trả về true khi role === 'quan_ly' (chỉ Quản trị viên mới được tạo, sửa, xóa, xuất bản, ẩn, ghim bài viết).
 */
function canManageArticles(role) {
  return role === ROLES.QUAN_LY;
}

/**
 * Lấy vai trò hiện tại của người dùng đang đăng nhập
 */
function getCurrentUserRole() {
  return currentUserProfile ? currentUserProfile.role : null;
}

// Xuất các hàm kiểm tra quyền ra window để sẵn sàng dùng cho các bước tiếp theo
window.canViewOwnerInfo = canViewOwnerInfo;
window.canImportInventory = canImportInventory;
window.canSubmitOwnerListing = canSubmitOwnerListing;
window.canManageArticles = canManageArticles;
window.getCurrentUserRole = getCurrentUserRole;
window.ROLES = ROLES;
window.ROLE_LABELS = ROLE_LABELS;

/* =========================================================
   MEMBER REGISTRY & PERSISTENCE (QUẢN LÝ THÀNH VIÊN)
========================================================= */
const USERS_REGISTRY_KEY = 'vta_registered_members_v1';
let currentFirebaseUser = null;
let currentUserProfile = null;

// Dữ liệu mẫu ban đầu để Bảng Quản trị viên có ngay danh sách trực quan
const DEFAULT_MEMBERS = [
  {
    id: 'mem_admin_root',
    name: 'Quản Trị Viên Hệ Thống',
    email: 'trumbds102@gmail.com',
    phone: '0946617017',
    role: 'quan_ly',
    isOnline: true,
    lastLoginAt: new Date().toISOString(),
    createdAt: '2026-01-01T08:00:00Z'
  },
  {
    id: 'mem_01',
    name: 'Ban Giám Đốc Vạn Tam An',
    email: 'admin@vantaman.vn',
    phone: '0946617017',
    role: 'quan_ly',
    isOnline: false,
    lastLoginAt: new Date().toISOString(),
    createdAt: '2026-01-10T08:00:00Z'
  },
  {
    id: 'mem_02',
    name: 'Nguyễn Văn Minh (Phòng KD)',
    email: 'minh.nguyen@vantaman.vn',
    phone: '0918123456',
    role: 'nhan_vien',
    isOnline: false,
    lastLoginAt: '2026-11-26T15:20:00Z',
    createdAt: '2026-02-15T09:00:00Z'
  },
  {
    id: 'mem_03',
    name: 'Lê Thị Thu Cúc (Tư vấn BĐS)',
    email: 'cuc.le@vantaman.vn',
    phone: '0939555888',
    role: 'nhan_vien',
    isOnline: false,
    lastLoginAt: '2026-11-25T11:45:00Z',
    createdAt: '2026-03-01T10:00:00Z'
  },
  {
    id: 'mem_04',
    name: 'Trần Hữu Nghĩa (CTV Cao Lãnh)',
    email: 'nghia.tran@gmail.com',
    phone: '0977222333',
    role: 'cong_tac_vien',
    isOnline: false,
    lastLoginAt: '2026-11-24T17:10:00Z',
    createdAt: '2026-04-12T14:30:00Z'
  },
  {
    id: 'mem_05',
    name: 'Đặng Quốc Huy (Khách hàng TP.HCM)',
    email: 'huy.dang@yahoo.com',
    phone: '0908777999',
    role: 'khach_hang',
    isOnline: false,
    lastLoginAt: '2026-11-20T08:15:00Z',
    createdAt: '2026-05-18T16:00:00Z'
  }
];

function getMembersRegistry() {
  try {
    const raw = localStorage.getItem(USERS_REGISTRY_KEY);
    let list = raw ? JSON.parse(raw) : [...DEFAULT_MEMBERS];

    // Đảm bảo trumbds102@gmail.com và các admin email luôn có trong danh sách với vai trò quan_ly
    let updated = false;
    ADMIN_EMAILS.forEach((adminEmail) => {
      const idx = list.findIndex((m) => m.email.toLowerCase() === adminEmail.toLowerCase());
      if (idx >= 0) {
        if (list[idx].role !== ROLES.QUAN_LY) {
          list[idx].role = ROLES.QUAN_LY;
          updated = true;
        }
      } else {
        // Nếu admin chưa có trong danh sách lưu tạm, chèn lên đầu
        list.unshift({
          id: 'mem_' + Date.now(),
          name: adminEmail === 'trumbds102@gmail.com' ? 'Quản Trị Viên Hệ Thống' : 'Ban Quản Trị',
          email: adminEmail,
          phone: '0946617017',
          role: ROLES.QUAN_LY,
          isOnline: false,
          lastLoginAt: new Date().toISOString(),
          createdAt: new Date().toISOString()
        });
        updated = true;
      }
    });

    if (!raw || updated) {
      localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify(list));
    }
    return list;
  } catch (e) {
    return [...DEFAULT_MEMBERS];
  }
}

function saveMembersRegistry(list) {
  try {
    localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('Lỗi lưu danh sách thành viên:', e);
  }
}

function findMemberByEmail(email) {
  if (!email) return null;
  const list = getMembersRegistry();
  return list.find((m) => m.email.toLowerCase() === email.toLowerCase());
}

function syncMemberSession(email, extraData = {}) {
  if (!email) return null;
  const list = getMembersRegistry();
  let index = list.findIndex((m) => m.email.toLowerCase() === email.toLowerCase());
  const now = new Date().toISOString();
  // Chỉ cấp quyền quan_ly khi UID khớp ADMIN_UID chính thức — không dùng email fallback
  const isAdmin = Boolean(currentFirebaseUser && currentFirebaseUser.uid === ADMIN_UID);

  let memberData;
  if (index >= 0) {
    memberData = {
      ...list[index],
      ...extraData,
      isOnline: extraData.isOnline !== undefined ? extraData.isOnline : true,
      lastLoginAt: now
    };
    if (isAdmin) {
      memberData.role = ROLES.QUAN_LY;
    } else if (memberData.role === ROLES.QUAN_LY) {
      memberData.role = extraData.role || ROLES.KHACH_HANG;
    }
    list[index] = memberData;
  } else {
    memberData = {
      id: 'mem_' + Date.now(),
      name: extraData.name || (email.split('@')[0]),
      email: email,
      phone: extraData.phone || '',
      role: isAdmin ? ROLES.QUAN_LY : (extraData.role || ROLES.KHACH_HANG),
      isOnline: true,
      lastLoginAt: now,
      createdAt: now
    };
    list.unshift(memberData);
  }

  saveMembersRegistry(list);
  return memberData;
}

/* =========================================================
   TOAST NOTIFICATION COMPONENT
========================================================= */
function showNotification(message, type = 'info') {
  const container = document.getElementById('vta-toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `vta-toast toast-${type}`;

  let iconSvg = '<svg class="w-5 h-5 text-blue-400 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
  if (type === 'error') {
    iconSvg = '<svg class="w-5 h-5 text-rose-400 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
  } else if (type === 'warning') {
    iconSvg = '<svg class="w-5 h-5 text-gold-400 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
  } else if (type === 'success') {
    iconSvg = '<svg class="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
  }

  toast.innerHTML = `
    ${iconSvg}
    <div class="flex-1 text-xs sm:text-sm font-medium leading-relaxed">${message}</div>
    <button type="button" class="text-slate-400 hover:text-white ml-2 text-xs font-bold cursor-pointer" aria-label="Đóng">&times;</button>
  `;

  toast.querySelector('button').addEventListener('click', () => {
    toast.remove();
  });

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

/* =========================================================
   FIREBASE AUTHENTICATION CONFIGURATION
========================================================= */
const firebaseConfig = {
  apiKey: "AIzaSyA4isfCDWVTaBxYHTyADjIIf4opCjfBKC0",
  authDomain: "vantamanreal.firebaseapp.com",
  projectId: "vantamanreal",
  storageBucket: "vantamanreal.firebasestorage.app",
  messagingSenderId: "622503382357",
  appId: "1:622503382357:web:8d78fa699f28167da7fe5c"
};

let firebaseAuth = null;
let firebaseDb = null;
if (typeof firebase !== 'undefined') {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  firebaseAuth = firebase.auth();
  try {
    if (typeof firebase.firestore === 'function') {
      firebaseDb = firebase.firestore();
    }
  } catch (err) {
    console.warn('Firestore initialization warning:', err);
  }
}

// DOM References
const header = document.getElementById('site-header');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIconOpen = document.getElementById('menu-icon-open');
const menuIconClose = document.getElementById('menu-icon-close');

const heroSearchForm = document.getElementById('hero-search-form');
const searchKeywordInput = document.getElementById('search-keyword');
const filterAreaSelect = document.getElementById('filter-area');
const filterTypeSelect = document.getElementById('filter-type');
const filterPriceSelect = document.getElementById('filter-price');
const filterSizeSelect = document.getElementById('filter-size');
const filterStatusSelect = document.getElementById('filter-status');
const quickFilterPills = document.querySelectorAll('.quick-pill');
const quickStatusPills = document.querySelectorAll('.status-pill');
const resetFiltersBtn = document.getElementById('reset-filters-btn');
const emptyResetBtn = document.getElementById('empty-reset-btn');

const propertyGrid = document.getElementById('property-grid');
const resultsCountEl = document.getElementById('results-count');
const emptyStateEl = document.getElementById('empty-state');

// Property Detail Modal References
const modal = document.getElementById('property-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalImageEl = document.getElementById('modal-image');
const modalPrevImgBtn = document.getElementById('modal-prev-img');
const modalNextImgBtn = document.getElementById('modal-next-img');
const modalGalleryCounter = document.getElementById('modal-gallery-counter');
const modalGalleryThumbs = document.getElementById('modal-gallery-thumbs');
const modalStatusBadge = document.getElementById('modal-status-badge');
const modalOwnerInfoContainer = document.getElementById('modal-owner-info-container');
const modalBookingForm = document.getElementById('modal-booking-form');
const bookingSuccess = document.getElementById('booking-success');
const bookingError = document.getElementById('booking-error');

// Lead Capture Form References
const leadForm = document.getElementById('lead-capture-form');
const leadError = document.getElementById('lead-error');
const leadSuccess = document.getElementById('lead-success');
const leadSuccessText = document.getElementById('lead-success-text');
const leadResetBtn = document.getElementById('lead-reset-btn');

// Auth Modal & Header User References
const authModal = document.getElementById('auth-modal');
const authBackdrop = document.getElementById('auth-backdrop');
const authContainer = document.getElementById('auth-container');
const authCloseBtn = document.getElementById('auth-close-btn');
const openAuthBtn = document.getElementById('open-auth-btn');
const mobileAuthBtn = document.getElementById('mobile-auth-btn');
const switchToSignUpBtn = document.getElementById('switch-to-signup');
const switchToSignInBtn = document.getElementById('switch-to-signin');
const mobileToSignUpBtn = document.getElementById('mobile-to-signup');
const mobileToSignInBtn = document.getElementById('mobile-to-signin');

const signInForm = document.getElementById('signin-form');
const signUpForm = document.getElementById('signup-form');
const signInFeedback = document.getElementById('signin-feedback');
const signUpFeedback = document.getElementById('signup-feedback');
const signInSubmitBtn = document.getElementById('signin-submit-btn');
const signUpSubmitBtn = document.getElementById('signup-submit-btn');

const userBadge = document.getElementById('user-badge');
const headerUsername = document.getElementById('header-username');
const userAvatarInitial = document.getElementById('user-avatar-initial');
const userRoleBadge = document.getElementById('user-role-badge');
const logoutBtn = document.getElementById('logout-btn');
const mobileUserBadge = document.getElementById('mobile-user-badge');
const mobileUsername = document.getElementById('mobile-username');
const mobileUserRoleBadge = document.getElementById('mobile-user-role-badge');
const mobileLogoutBtn = document.getElementById('mobile-logout-btn');

// Header Action & Admin Buttons
const adminPortalBtn = document.getElementById('admin-portal-btn');
const mobileAdminPortalBtn = document.getElementById('mobile-admin-portal-btn');
const navBtnPostListing = document.getElementById('nav-btn-post-listing');
const mobileBtnPostListing = document.getElementById('mobile-btn-post-listing');
const navBtnImportInventory = document.getElementById('nav-btn-import-inventory');
const mobileBtnImportInventory = document.getElementById('mobile-btn-import-inventory');

// Admin Modal References
const adminModal = document.getElementById('admin-modal');
const adminModalBackdrop = document.getElementById('admin-modal-backdrop');
const adminModalCloseBtn = document.getElementById('admin-modal-close-btn');
const tabBtnMembers = document.getElementById('tab-btn-members');
const tabBtnMatrix = document.getElementById('tab-btn-matrix');
const tabBtnArticles = document.getElementById('tab-btn-articles');
const adminViewMembers = document.getElementById('admin-view-members');
const adminViewMatrix = document.getElementById('admin-view-matrix');
const adminViewArticles = document.getElementById('admin-view-articles');
const adminSearchInput = document.getElementById('admin-search-input');
const adminFilterRole = document.getElementById('admin-filter-role');
const adminMembersTbody = document.getElementById('admin-members-tbody');
const adminFilterCount = document.getElementById('admin-filter-count');
const adminTotalCount = document.getElementById('admin-total-count');
const btnAdminAddInventory = document.getElementById('btn-admin-add-inventory');
const btnAdminAddArticleTop = document.getElementById('btn-admin-add-article-top');

// CMS Admin References
const adminArticlesTabCount = document.getElementById('admin-articles-tab-count');
const adminArticleSearch = document.getElementById('admin-article-search');
const adminArticleFilterCat = document.getElementById('admin-article-filter-cat');
const adminArticleFilterStatus = document.getElementById('admin-article-filter-status');
const btnCreateArticle = document.getElementById('btn-create-article');
const adminArticlesTbody = document.getElementById('admin-articles-tbody');
const cmsStatTotal = document.getElementById('cms-stat-total');
const cmsStatPublished = document.getElementById('cms-stat-published');
const cmsStatDraft = document.getElementById('cms-stat-draft');
const cmsStatHidden = document.getElementById('cms-stat-hidden');
const cmsStatPinned = document.getElementById('cms-stat-pinned');

// Article Editor Modal References
const articleEditorModal = document.getElementById('article-editor-modal');
const articleEditorBackdrop = document.getElementById('article-editor-backdrop');
const editorModalCloseBtn = document.getElementById('editor-modal-close-btn');
const articleEditorForm = document.getElementById('article-editor-form');
const editorArticleId = document.getElementById('editor-article-id');
const editorTitle = document.getElementById('editor-title');
const editorCategory = document.getElementById('editor-category');
const editorSourceName = document.getElementById('editor-source-name');
const editorSourceUrl = document.getElementById('editor-source-url');
const editorIsPinned = document.getElementById('editor-is-pinned');
const editorCoverUrl = document.getElementById('editor-cover-url');
const editorCoverPreview = document.getElementById('editor-cover-preview');
const editorSummary = document.getElementById('editor-summary');
const editorWysiwyg = document.getElementById('editor-wysiwyg');
const btnEditorPreview = document.getElementById('btn-editor-preview');
const btnEditorDraft = document.getElementById('btn-editor-draft');
const btnEditorPublish = document.getElementById('btn-editor-publish');
const editorStatusBadge = document.getElementById('editor-status-badge');

// Article Detail Modal References
const articleDetailModal = document.getElementById('article-detail-modal');
const articleDetailBackdrop = document.getElementById('article-detail-backdrop');
const articleDetailCloseBtn = document.getElementById('article-detail-close-btn');
const detailBtnBack = document.getElementById('detail-btn-back');
const detailCategoryBadge = document.getElementById('detail-category-badge');
const detailPinnedBadge = document.getElementById('detail-pinned-badge');
const detailArticleTitle = document.getElementById('detail-article-title');
const detailArticleAuthor = document.getElementById('detail-article-author');
const detailArticleDate = document.getElementById('detail-article-date');
const detailReadTime = document.getElementById('detail-read-time');
const detailViewsCount = document.getElementById('detail-views-count');
const detailSourceBox = document.getElementById('detail-source-box');
const detailSourceName = document.getElementById('detail-source-name');
const detailSourceLink = document.getElementById('detail-source-link');
const detailCoverImg = document.getElementById('detail-cover-img');
const detailArticleSummary = document.getElementById('detail-article-summary');
const detailArticleBody = document.getElementById('detail-article-body');
const btnShareCopy = document.getElementById('btn-share-copy');
const detailRelatedGrid = document.getElementById('detail-related-grid');

// Client News Section References
const newsSearchInput = document.getElementById('news-search-input');
const newsCountDisplay = document.getElementById('news-count-display');
const newsArticlesGrid = document.getElementById('news-articles-grid');
const newsEmptyState = document.getElementById('news-empty-state');
const newsResetFilterBtn = document.getElementById('news-reset-filter-btn');
const newsPagination = document.getElementById('news-pagination');
const newsCatPills = document.querySelectorAll('.news-cat-pill');

// Stats counters
const statCountAdmin = document.getElementById('stat-count-admin');
const statCountStaff = document.getElementById('stat-count-staff');
const statCountCtv = document.getElementById('stat-count-ctv');
const statCountCustomer = document.getElementById('stat-count-customer');

// Inventory Modal References
const inventoryModal = document.getElementById('inventory-modal');
const inventoryModalBackdrop = document.getElementById('inventory-modal-backdrop');
const inventoryModalCloseBtn = document.getElementById('inventory-modal-close-btn');
const inventoryModalTitle = document.getElementById('inventory-modal-title');
const inventoryImportForm = document.getElementById('inventory-import-form');
const invStaffCodeInput = document.getElementById('inv-staff-code');
const invCreatedVnDisplay = document.getElementById('inv-created-vn-display');
const invImageFilesInput = document.getElementById('inv-image-files');
const invAddUrlBtn = document.getElementById('inv-add-url-btn');
const invImagesCountEl = document.getElementById('inv-images-count');
const invUploadProgressEl = document.getElementById('inv-upload-progress');
const invImagesPreviewEl = document.getElementById('inv-images-preview');
const invOwnerSectionContainer = document.getElementById('inv-owner-section-container');
const invSubmitBtn = document.getElementById('inv-submit-btn');
const invDeleteBtn = document.getElementById('inv-delete-btn');

/**
 * Normalize Vietnamese text for accent-insensitive search.
 */
function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

/**
 * Validate Vietnamese phone number format.
 */
function isValidPhone(phone) {
  const digits = phone.replace(/[\s.-]/g, '');
  return /^(\+?84|0)\d{8,10}$/.test(digits);
}

/**
 * Check strict manager role (chỉ currentUserProfile.role === 'quan_ly').
 */
function isStrictManager() {
  return Boolean(
    currentFirebaseUser &&
    currentFirebaseUser.uid === ADMIN_UID &&
    currentUserProfile &&
    currentUserProfile.role === ROLES.QUAN_LY
  );
}

/**
 * Format timestamp strictly in Vietnam timezone (Asia/Ho_Chi_Minh) as HH:mm:ss dd/MM/yyyy.
 */
function formatVietnamDateTime(date = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).formatToParts(date);
    const map = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });
    const hh = map.hour === '24' ? '00' : map.hour;
    return `${hh}:${map.minute}:${map.second} ${map.day}/${map.month}/${map.year}`;
  } catch (e) {
    const d = new Date(date);
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  }
}

/**
 * Strip owner sensitive fields from a property object.
 */
function stripOwnerFields(prop) {
  if (!prop || typeof prop !== 'object') return prop;
  const copy = { ...prop };
  delete copy.ownerName;
  delete copy.ownerPhone;
  delete copy.ownerNote;
  return copy;
}

/**
 * Parse Vietnamese area string (e.g. "1.450 m²", "120 m²") into square meters number.
 */
function parseAreaSqm(areaValue) {
  if (typeof areaValue === 'number' && !isNaN(areaValue)) return areaValue;
  const raw = String(areaValue || '')
    .toLowerCase()
    .replace(/m²|m2/g, '')
    .trim();
  if (!raw) return NaN;
  // Handle Vietnamese thousands dot (e.g. 1.450 -> 1450)
  if (/^\d{1,3}(\.\d{3})+$/.test(raw)) {
    return parseFloat(raw.replace(/\./g, ''));
  }
  const normalized = raw.replace(/,/g, '.').replace(/[^\d.]/g, '');
  return parseFloat(normalized);
}

/**
 * Check if property size matches selected filter bucket.
 */
function matchesSizeRange(areaStr, rangeKey) {
  if (!rangeKey || rangeKey === 'all') return true;
  const sqm = parseAreaSqm(areaStr);
  if (isNaN(sqm)) return false;
  switch (rangeKey) {
    case 'under-100':
      return sqm < 100;
    case '100-300':
      return sqm >= 100 && sqm <= 300;
    case '300-1000':
      return sqm > 300 && sqm <= 1000;
    case 'over-1000':
      return sqm > 1000;
    default:
      return true;
  }
}

/**
 * Check if property price matches selected filter bucket.
 */
function matchesPriceRange(priceBillion, rangeKey) {
  switch (rangeKey) {
    case 'under-2':
      return priceBillion < 2;
    case '2-5':
      return priceBillion >= 2 && priceBillion <= 5;
    case '5-10':
      return priceBillion > 5 && priceBillion <= 10;
    case 'over-10':
      return priceBillion > 10;
    default:
      return true;
  }
}

/* =========================================================
   PROPERTIES CACHE (localStorage), DELETED SAMPLES, UPLOAD & FIRESTORE/SHEET SYNC
========================================================= */

function getDeletedSampleIds() {
  try {
    const raw = localStorage.getItem(DELETED_SAMPLES_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveDeletedSampleIds(ids) {
  try {
    const unique = Array.from(new Set((Array.isArray(ids) ? ids : []).filter(Boolean)));
    localStorage.setItem(DELETED_SAMPLES_CACHE_KEY, JSON.stringify(unique));
    return unique;
  } catch (e) {
    return [];
  }
}

async function syncDeletedSamplesFromFirestore() {
  const localIds = getDeletedSampleIds();
  if (!firebaseDb) return localIds;
  try {
    const docSnap = await firebaseDb
      .collection(FIRESTORE_SETTINGS_COLLECTION)
      .doc(DELETED_SAMPLES_DOC_ID)
      .get();
    if (docSnap.exists) {
      const data = docSnap.data() || {};
      const remoteIds = Array.isArray(data.ids) ? data.ids : [];
      // Merge both without losing previously recorded deletions
      const merged = saveDeletedSampleIds([...localIds, ...remoteIds]);
      return merged;
    }
  } catch (err) {
    console.warn('Không đọc được settings/deleted_samples từ Firestore:', err.message);
  }
  return localIds;
}

async function recordDeletedPropertyId(propertyId) {
  if (!propertyId) return;
  const merged = saveDeletedSampleIds([...getDeletedSampleIds(), propertyId]);
  if (firebaseDb && isStrictManager()) {
    try {
      await firebaseDb
        .collection(FIRESTORE_SETTINGS_COLLECTION)
        .doc(DELETED_SAMPLES_DOC_ID)
        .set(
          {
            ids: merged,
            updatedAt: new Date().toISOString()
          },
          { merge: true }
        );
    } catch (err) {
      console.warn('Không thể ghi settings/deleted_samples lên Firestore:', err.message);
    }
  }
}

function getPropertyOwnersMap() {
  if (!isStrictManager()) return {};
  try {
    const raw = localStorage.getItem(PROPERTY_OWNERS_CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function savePropertyOwnersMap(map) {
  if (!isStrictManager()) return;
  try {
    localStorage.setItem(PROPERTY_OWNERS_CACHE_KEY, JSON.stringify(map || {}));
  } catch (e) {
    console.error('Lỗi lưu cache chủ đất:', e);
  }
}

function clearPropertyOwnersCache() {
  try {
    localStorage.removeItem(PROPERTY_OWNERS_CACHE_KEY);
  } catch (e) { }
  // Strip owner fields from public properties cache as well
  try {
    const raw = localStorage.getItem(PROPERTIES_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        localStorage.setItem(PROPERTIES_CACHE_KEY, JSON.stringify(parsed.map(stripOwnerFields)));
      }
    }
  } catch (e) { }
}

function normalizePropertyItem(item) {
  const rawImages = Array.isArray(item.images)
    ? item.images.filter((u) => typeof u === 'string' && u.trim()).slice(0, MAX_PROPERTY_IMAGES)
    : [];
  if (rawImages.length === 0 && typeof item.image === 'string' && item.image.trim()) {
    rawImages.push(item.image.trim());
  }
  const coverImage = rawImages[0] || DEFAULT_PROPERTY_IMAGE;
  const normalized = {
    ...item,
    images: rawImages.length > 0 ? rawImages : [coverImage],
    image: coverImage,
    status: PROPERTY_STATUSES[item.status] ? item.status : 'dang-ban'
  };
  return isStrictManager() ? normalized : stripOwnerFields(normalized);
}

function getPropertiesList() {
  const deletedIds = new Set(getDeletedSampleIds());
  try {
    const raw = localStorage.getItem(PROPERTIES_CACHE_KEY);
    let list;
    if (raw === null) {
      list = DEFAULT_PROPERTIES
        .filter((p) => !deletedIds.has(p.id))
        .map(normalizePropertyItem);
      localStorage.setItem(PROPERTIES_CACHE_KEY, JSON.stringify(list.map(stripOwnerFields)));
    } else {
      const parsed = JSON.parse(raw);
      list = Array.isArray(parsed)
        ? parsed.filter((p) => p && !deletedIds.has(p.id)).map(normalizePropertyItem)
        : DEFAULT_PROPERTIES.filter((p) => !deletedIds.has(p.id)).map(normalizePropertyItem);
    }
    PROPERTIES = list;
    return list;
  } catch (e) {
    console.error('Lỗi đọc cache BĐS:', e);
    PROPERTIES = DEFAULT_PROPERTIES.filter((p) => !deletedIds.has(p.id)).map(normalizePropertyItem);
    return PROPERTIES;
  }
}

function savePropertiesList(list) {
  try {
    const deletedIds = new Set(getDeletedSampleIds());
    // Public cache KHÔNG bao giờ lưu ownerName / ownerPhone / ownerNote
    const cleanPublicList = list
      .filter((item) => item && !deletedIds.has(item.id))
      .map((item) => stripOwnerFields(normalizePropertyItem(item)));
    localStorage.setItem(PROPERTIES_CACHE_KEY, JSON.stringify(cleanPublicList));
    PROPERTIES = cleanPublicList;
  } catch (e) {
    console.error('Lỗi lưu cache BĐS:', e);
  }
}

  let isPropertiesSyncing = false;
  async function syncPropertiesFromFirestore() {
    if (!firebaseDb || isPropertiesSyncing) return;
    isPropertiesSyncing = true;
    try {
      // 1. Luôn đồng bộ danh sách ID BĐS mẫu/cũ đã bị Admin xóa vĩnh viễn
      const deletedIds = await syncDeletedSamplesFromFirestore();
      const deletedSet = new Set(deletedIds);

      const snapshot = await firebaseDb.collection(FIRESTORE_PROPERTIES_COLLECTION).get();
      if (!snapshot.empty) {
        const remoteList = [];
        snapshot.forEach((doc) => {
          if (!deletedSet.has(doc.id)) {
            remoteList.push(normalizePropertyItem({ id: doc.id, ...doc.data() }));
          }
        });
        remoteList.sort((a, b) => {
          return new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0);
        });
        savePropertiesList(remoteList);

        // Nếu là Quản lý (role === 'quan_ly'), đồng bộ thêm collection property_owners
        if (isStrictManager()) {
          try {
            const ownersSnap = await firebaseDb.collection(FIRESTORE_PROPERTY_OWNERS_COLLECTION).get();
            const ownersMap = getPropertyOwnersMap();
            ownersSnap.forEach((doc) => {
              if (deletedSet.has(doc.id)) return;
              const data = doc.data() || {};
              ownersMap[doc.id] = {
                ownerName: data.ownerName || '',
                ownerPhone: data.ownerPhone || '',
                ownerNote: data.ownerNote || ''
              };
            });
            savePropertyOwnersMap(ownersMap);
          } catch (ownerErr) {
            console.warn('Không thể tải thông tin chủ đất từ Firestore:', ownerErr.message);
          }
        }

        applyFilters();
      } else if (isStrictManager()) {
        // Chỉ seed những BĐS mẫu CHƯA từng bị Admin xóa
        const remainingSamples = DEFAULT_PROPERTIES.filter((prop) => !deletedSet.has(prop.id));
        if (remainingSamples.length > 0) {
          const batch = firebaseDb.batch();
          remainingSamples.forEach((prop) => {
            const docRef = firebaseDb.collection(FIRESTORE_PROPERTIES_COLLECTION).doc(prop.id);
            batch.set(docRef, stripOwnerFields(normalizePropertyItem(prop)));
          });
          await batch.commit();
          console.log('Đã khởi tạo dữ liệu BĐS mẫu (chưa bị xóa) lên collection "properties".');
          isPropertiesSyncing = false;
          await syncPropertiesFromFirestore();
          return;
        } else {
          // Admin đã xóa sạch tất cả BĐS -> giữ danh sách rỗng, tuyệt đối không khôi phục mẫu
          savePropertiesList([]);
          applyFilters();
        }
      } else {
        // Khách thường khi collection trống & đã có deleted_samples -> cập nhật cache lọc bỏ mẫu đã xóa
        applyFilters();
      }
    } catch (err) {
      console.warn('Đang dùng cache cục bộ cho BĐS (Firestore properties):', err.message);
    } finally {
      isPropertiesSyncing = false;
    }
  }

  async function savePropertyToFirestore(property, ownerData = null) {
    if (!firebaseDb) return false;
    try {
      const publicPayload = stripOwnerFields(normalizePropertyItem(property));
      await firebaseDb
        .collection(FIRESTORE_PROPERTIES_COLLECTION)
        .doc(property.id)
        .set(publicPayload, { merge: true });

      // Chỉ Quản lý mới được lưu thông tin chủ đất lên collection bảo mật riêng
      if (isStrictManager() && ownerData) {
        await firebaseDb
          .collection(FIRESTORE_PROPERTY_OWNERS_COLLECTION)
          .doc(property.id)
          .set(
            {
              propertyId: property.id,
              ownerName: ownerData.ownerName || '',
              ownerPhone: ownerData.ownerPhone || '',
              ownerNote: ownerData.ownerNote || '',
              updatedAt: new Date().toISOString()
            },
            { merge: true }
          );
      }
      return true;
    } catch (err) {
      console.warn('Lỗi ghi sản phẩm BĐS lên Firestore:', err);
      return false;
    }
  }

  async function deletePropertyFromFirestore(propertyId) {
    if (!firebaseDb) return false;
    try {
      await firebaseDb.collection(FIRESTORE_PROPERTIES_COLLECTION).doc(propertyId).delete();
      if (isStrictManager()) {
        try {
          await firebaseDb.collection(FIRESTORE_PROPERTY_OWNERS_COLLECTION).doc(propertyId).delete();
        } catch (_) { }
        await recordDeletedPropertyId(propertyId);
      }
      return true;
    } catch (err) {
      console.warn('Lỗi xóa sản phẩm BĐS trên Firestore:', err);
      return false;
    }
  }

  /**
   * Nén ảnh qua HTML5 Canvas: chiều ngang tối đa 1200px, xuất image/jpeg chất lượng 0.78.
   */
  function compressImageToJpegBase64(file, maxWidth = 1200, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const objectUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          let targetWidth = img.naturalWidth || img.width;
          let targetHeight = img.naturalHeight || img.height;
          if (targetWidth > maxWidth) {
            targetHeight = Math.round(targetHeight * (maxWidth / targetWidth));
            targetWidth = maxWidth;
          }
          const canvas = document.createElement('canvas');
          canvas.width = targetWidth;
          canvas.height = targetHeight;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, targetWidth, targetHeight);
          ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          const base64 = dataUrl.split(',')[1] || '';
          URL.revokeObjectURL(objectUrl);
          resolve(base64);
        } catch (err) {
          URL.revokeObjectURL(objectUrl);
          reject(err);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error(`Không thể đọc file ảnh: ${file.name}`));
      };
      img.src = objectUrl;
    });
  }

  /**
   * Upload 1 ảnh đã nén lên Google Apps Script Webhook (đọc JSON { status: 'ok', url }).
   */
  async function uploadCompressedImageToWebhook(file, index, total) {
    if (invUploadProgressEl) {
      invUploadProgressEl.textContent = `Đang tải ảnh ${index + 1}/${total}...`;
      invUploadProgressEl.classList.remove('hidden');
    }
    const base64 = await compressImageToJpegBase64(file, 1200, 0.78);
    const safeBaseName = (file.name || `bds_${Date.now()}_${index + 1}`)
      .replace(/\.[^/.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]/g, '_');
    const fileName = `${safeBaseName}_${Date.now()}.jpg`;

    let response;
    try {
      response = await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'UPLOAD_IMAGE',
          fileName: fileName,
          mimeType: 'image/jpeg',
          base64: base64
        })
      });
    } catch (netErr) {
      throw new Error(
        'Không thể kết nối Webhook Google Apps Script (lỗi CORS/403 hoặc mạng). Vui lòng kiểm tra mục Deploy Web App đang bật "Anyone" (Bất kỳ ai).'
      );
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} khi tải ảnh ${index + 1}`);
    }
    const result = await response.json();
    if (!result || result.status !== 'ok' || !result.url) {
      throw new Error((result && result.message) || `Server không trả về URL cho ảnh ${index + 1}`);
    }
    return result.url;
  }

  /**
   * Đồng bộ thời gian thực sang Google Sheet khi NHẬP MỚI / CẬP NHẬT / XÓA.
   */
  async function syncPropertyToGoogleSheet(actionName, propertyRecord, ownerData = {}) {
    try {
      const statusKey = PROPERTY_STATUSES[propertyRecord.status] ? propertyRecord.status : 'dang-ban';
      const imagesList = Array.isArray(propertyRecord.images)
        ? propertyRecord.images.slice(0, MAX_PROPERTY_IMAGES)
        : (propertyRecord.image ? [propertyRecord.image] : []);

      const payload = {
        createdAtVN: propertyRecord.createdAtVN || formatVietnamDateTime(new Date()),
        updatedAtVN: propertyRecord.updatedAtVN || propertyRecord.createdAtVN || formatVietnamDateTime(new Date()),
        action: actionName,
        id: propertyRecord.id || '',
        staffCode: propertyRecord.staffCode || '',
        title: propertyRecord.title || '',
        type: propertyRecord.typeLabel || propertyRecord.type || '',
        area: propertyRecord.areaZone || '',
        price: propertyRecord.priceBillion ?? '',
        size: propertyRecord.area || '',
        dimensions: propertyRecord.dimensions || '',
        status: PROPERTY_STATUSES[statusKey].label,
        ownerName: ownerData?.ownerName || '',
        ownerPhone: ownerData?.ownerPhone || '',
        ownerNote: ownerData?.ownerNote || '',
        images: imagesList
      };

      await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.warn('Cảnh báo đồng bộ Google Sheet:', err);
    }
  }

  /**
   * Render property cards into the grid.
   */
  function renderProperties(list) {
    propertyGrid.innerHTML = '';
    const currentRole = getCurrentUserRole();
    const canEditInventory = canImportInventory(currentRole);
    const isAdmin = isStrictManager();

    if (list.length === 0) {
      propertyGrid.classList.add('hidden');
      emptyStateEl.classList.remove('hidden');
    } else {
      propertyGrid.classList.remove('hidden');
      emptyStateEl.classList.add('hidden');

      const fragment = document.createDocumentFragment();
      list.forEach((item) => {
        const card = document.createElement('article');
        card.className =
          'property-card bg-white rounded-2xl overflow-hidden border border-navy-border/25 shadow-sm flex flex-col';

        const statusKey = PROPERTY_STATUSES[item.status] ? item.status : 'dang-ban';
        const statusMeta = PROPERTY_STATUSES[statusKey];
        const coverUrl =
          (Array.isArray(item.images) && item.images[0]) || item.image || DEFAULT_PROPERTY_IMAGE;
        const imagesCount = Array.isArray(item.images) ? item.images.length : 1;

        // Badge NV:... chỉ dành riêng cho Admin (role === 'quan_ly') xem
        const adminStaffBadgeHtml =
          isAdmin && item.staffCode
            ? `<span class="px-2 py-0.5 rounded-full bg-indigo-950/90 border border-indigo-400/60 text-indigo-200 text-[10px] font-extrabold tracking-wide">NV: ${item.staffCode}</span>`
            : '';

        // Quản lý có quyền Xóa bất kỳ BĐS nào (kể cả BĐS mẫu & BĐS cũ); Nhân viên chỉ được Sửa
        const staffControlsHtml = canEditInventory
          ? `
          <div class="flex items-center gap-2 mt-2.5 pt-2.5 border-t border-slate-100">
            <button
              type="button"
              data-edit-property="${item.id}"
              class="flex-1 py-1.5 px-2.5 rounded-lg bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200 font-bold text-xs transition-colors cursor-pointer"
            >
              Sửa BĐS
            </button>
            ${isAdmin
            ? `<button
                    type="button"
                    data-delete-property="${item.id}"
                    class="py-1.5 px-3 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 font-bold text-xs transition-colors cursor-pointer"
                  >
                    Xóa BĐS
                  </button>`
            : ''
          }
          </div>
        `
          : '';

        card.innerHTML = `
        <div class="relative aspect-[16/10] overflow-hidden bg-slate-200 group">
          <img
            src="${coverUrl}"
            alt="${item.title}"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onerror="this.src='${DEFAULT_PROPERTY_IMAGE}'"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent"></div>
          <div class="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              <span class="px-3 py-1 rounded-full bg-navy-900/90 text-gold-200 text-xs font-bold backdrop-blur-sm border border-navy-glow/50">
                ${item.typeLabel}
              </span>
              <span class="px-2.5 py-1 rounded-full bg-gradient-to-r from-gold-200 to-gold-500 text-navy-950 text-xs font-extrabold">
                ${item.badge || 'Thẩm định'}
              </span>
              ${adminStaffBadgeHtml}
            </div>
            <span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold shadow-sm shrink-0 ${statusMeta.cardBadgeClass}">
              ${statusMeta.label}
            </span>
          </div>
          <div class="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
            <span class="text-xl font-extrabold text-gold-200 drop-shadow">
              ${item.priceText}
            </span>
            <div class="flex items-center gap-1.5">
              ${imagesCount > 1
            ? `<span class="px-2 py-1 rounded-lg bg-navy-950/85 border border-gold-400/40 text-gold-200 text-[11px] font-bold">${imagesCount} ảnh</span>`
            : ''
          }
              <span class="px-2.5 py-1 rounded-lg bg-navy-950/90 border border-navy-glow/50 text-white text-xs font-bold shadow-sm">
                ${item.area}
              </span>
            </div>
          </div>
        </div>

        <div class="p-5 flex-1 flex flex-col">
          <div class="flex items-center justify-between gap-2 text-xs font-semibold mb-2">
            <span class="inline-flex items-center gap-1.5 text-emerald-700">
              <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span>${item.legal}</span>
            </span>
          </div>

          <h3 class="font-bold text-lg text-navy-900 leading-snug mb-2 line-clamp-2">
            ${item.title}
          </h3>

          <p class="flex items-start gap-1.5 text-xs sm:text-sm text-slate-500 mb-4">
            <svg class="w-4 h-4 text-navy-border shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>${item.location}</span>
          </p>

          <!-- Mini Specs -->
          <div class="grid grid-cols-2 gap-2 py-3 px-3 rounded-xl bg-ivory border border-navy-border/15 text-xs text-slate-600 mb-5 mt-auto">
            <div>
              <span class="text-slate-400 block text-[11px]">Kích thước</span>
              <span class="font-semibold text-navy-900">${item.dimensions}</span>
            </div>
            <div>
              <span class="text-slate-400 block text-[11px]">Khu vực</span>
              <span class="font-semibold text-navy-900 truncate block">${item.areaZone}</span>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-2">
            <button
              type="button"
              data-open-modal="${item.id}"
              class="flex-1 py-2.5 px-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-gold-200 border border-navy-border hover:border-navy-glow font-bold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              Xem chi tiết
            </button>
            <a
              href="https://zalo.me/0946617017"
              target="_blank"
              rel="noopener noreferrer"
              title="Liên hệ nhanh qua Zalo 0946.617.017"
              class="py-2.5 px-3.5 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-200 hover:border-blue-600 font-bold text-xs sm:text-sm transition-colors"
            >
              Zalo
            </a>
            <a
              href="tel:0946617017"
              title="Gọi hotline 0946.617.017"
              aria-label="Gọi hotline 0946.617.017"
              class="p-2.5 rounded-xl bg-gold-500/20 hover:bg-gold-500 text-navy-900 border border-gold-500/40 transition-colors"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          </div>
          ${staffControlsHtml}
        </div>
      `;

        fragment.appendChild(card);
      });

      propertyGrid.appendChild(fragment);
    }

    resultsCountEl.innerHTML = `Đang hiển thị <span class="font-bold text-navy-900">${list.length}</span> sản phẩm phù hợp tại Cao Lãnh`;
  }

  /**
   * Sync quick pills state with select dropdowns.
   */
  function syncQuickPills(activeType, activeStatus = 'all') {
    quickFilterPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.type === activeType);
    });
    quickStatusPills.forEach((pill) => {
      const isActive = pill.dataset.status === activeStatus;
      pill.classList.toggle('active', isActive);
      if (isActive) {
        pill.classList.add('bg-navy-900', 'text-gold-200');
        pill.classList.remove('bg-white');
      } else {
        pill.classList.remove('bg-navy-900', 'text-gold-200');
        pill.classList.add('bg-white');
      }
    });
  }

  /**
   * Apply all active filters (keyword + areaZone + type + price + size + status) and re-render.
   */
  function applyFilters({ scrollToResults = false } = {}) {
    const properties = getPropertiesList();
    const keyword = normalizeText(searchKeywordInput ? searchKeywordInput.value : '');
    const selectedArea = filterAreaSelect ? filterAreaSelect.value : 'all';
    const selectedType = filterTypeSelect ? filterTypeSelect.value : 'all';
    const selectedPrice = filterPriceSelect ? filterPriceSelect.value : 'all';
    const selectedSize = filterSizeSelect ? filterSizeSelect.value : 'all';
    const selectedStatus = filterStatusSelect ? filterStatusSelect.value : 'all';

    const filtered = properties.filter((item) => {
      const matchesArea =
        selectedArea === 'all' ||
        item.areaZone === selectedArea ||
        normalizeText(item.location).includes(normalizeText(selectedArea));

      const matchesType = selectedType === 'all' || item.type === selectedType;
      const matchesPrice = matchesPriceRange(item.priceBillion, selectedPrice);
      const matchesSize = matchesSizeRange(item.area, selectedSize);
      const itemStatus = PROPERTY_STATUSES[item.status] ? item.status : 'dang-ban';
      const matchesStatus = selectedStatus === 'all' || itemStatus === selectedStatus;

      const searchable = normalizeText(
        `${item.title} ${item.location} ${item.areaZone} ${item.typeLabel} ${item.legal} ${item.description}`
      );
      const matchesKeyword = !keyword || searchable.includes(keyword);

      return matchesArea && matchesType && matchesPrice && matchesSize && matchesStatus && matchesKeyword;
    });

    syncQuickPills(selectedType, selectedStatus);

    const hasActiveFilter =
      keyword !== '' ||
      selectedArea !== 'all' ||
      selectedType !== 'all' ||
      selectedPrice !== 'all' ||
      selectedSize !== 'all' ||
      selectedStatus !== 'all';
    resetFiltersBtn.classList.toggle('hidden', !hasActiveFilter);
    resetFiltersBtn.classList.toggle('inline-flex', hasActiveFilter);

    renderProperties(filtered);

    if (scrollToResults) {
      document.getElementById('danh-sach-du-an').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /**
   * Reset all search filters to default.
   */
  function resetAllFilters() {
    if (searchKeywordInput) searchKeywordInput.value = '';
    if (filterAreaSelect) filterAreaSelect.value = 'all';
    if (filterTypeSelect) filterTypeSelect.value = 'all';
    if (filterPriceSelect) filterPriceSelect.value = 'all';
    if (filterSizeSelect) filterSizeSelect.value = 'all';
    if (filterStatusSelect) filterStatusSelect.value = 'all';
    applyFilters();
  }

  let modalGalleryImages = [];
  let modalGalleryIndex = 0;

  function renderModalGallery() {
    if (!modalImageEl) return;
    const total = modalGalleryImages.length;
    const currentUrl = modalGalleryImages[modalGalleryIndex] || DEFAULT_PROPERTY_IMAGE;
    modalImageEl.src = currentUrl;

    if (modalGalleryCounter) {
      modalGalleryCounter.textContent = `${modalGalleryIndex + 1} / ${total}`;
      modalGalleryCounter.classList.toggle('hidden', total <= 1);
    }
    if (modalPrevImgBtn) {
      modalPrevImgBtn.classList.toggle('hidden', total <= 1);
      modalPrevImgBtn.classList.toggle('flex', total > 1);
    }
    if (modalNextImgBtn) {
      modalNextImgBtn.classList.toggle('hidden', total <= 1);
      modalNextImgBtn.classList.toggle('flex', total > 1);
    }
    if (modalGalleryThumbs) {
      if (total <= 1) {
        modalGalleryThumbs.innerHTML = '';
        modalGalleryThumbs.classList.add('hidden');
      } else {
        modalGalleryThumbs.classList.remove('hidden');
        modalGalleryThumbs.innerHTML = '';
        modalGalleryImages.forEach((url, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${idx === modalGalleryIndex ? 'border-gold-400 scale-105 shadow-md' : 'border-navy-border/60 opacity-70 hover:opacity-100'
            }`;
          const img = document.createElement('img');
          img.src = url;
          img.alt = `Ảnh ${idx + 1}`;
          img.className = 'w-full h-full object-cover';
          img.onerror = () => {
            img.src = DEFAULT_PROPERTY_IMAGE;
          };
          btn.appendChild(img);
          btn.addEventListener('click', () => {
            modalGalleryIndex = idx;
            renderModalGallery();
          });
          modalGalleryThumbs.appendChild(btn);
        });
      }
    }
  }

  if (modalPrevImgBtn) {
    modalPrevImgBtn.addEventListener('click', () => {
      if (modalGalleryImages.length <= 1) return;
      modalGalleryIndex = (modalGalleryIndex - 1 + modalGalleryImages.length) % modalGalleryImages.length;
      renderModalGallery();
    });
  }

  if (modalNextImgBtn) {
    modalNextImgBtn.addEventListener('click', () => {
      if (modalGalleryImages.length <= 1) return;
      modalGalleryIndex = (modalGalleryIndex + 1) % modalGalleryImages.length;
      renderModalGallery();
    });
  }

  /**
   * Open property detail modal by ID.
   * Chỉ render khối "Thông Tin Chủ Đất" vào DOM khi currentUserProfile.role === 'quan_ly'.
   */
  function openPropertyModal(propertyId) {
    const list = getPropertiesList();
    const item = list.find((p) => p.id === propertyId);
    if (!item) return;

    modalGalleryImages =
      Array.isArray(item.images) && item.images.length > 0
        ? item.images.slice(0, MAX_PROPERTY_IMAGES)
        : [item.image || DEFAULT_PROPERTY_IMAGE];
    modalGalleryIndex = 0;
    if (modalImageEl) modalImageEl.alt = item.title;
    renderModalGallery();

    document.getElementById('modal-category').textContent = item.typeLabel;
    document.getElementById('modal-area-badge').textContent = item.areaZone;
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-price').textContent = item.priceText;
    document.getElementById('modal-location').textContent = item.location;
    document.getElementById('modal-area').textContent = item.area;
    document.getElementById('modal-dimensions').textContent = item.dimensions;
    document.getElementById('modal-direction').textContent = item.direction;
    document.getElementById('modal-road').textContent = item.road;
    document.getElementById('modal-legal').textContent = item.legal;
    document.getElementById('modal-description').textContent = item.description;
    document.getElementById('booking-property-id').value = item.title;

    if (modalStatusBadge) {
      const statusKey = PROPERTY_STATUSES[item.status] ? item.status : 'dang-ban';
      const statusMeta = PROPERTY_STATUSES[statusKey];
      modalStatusBadge.textContent = statusMeta.label;
      modalStatusBadge.className = `px-3 py-1 rounded-full text-xs font-extrabold border ${statusMeta.modalBadgeClass}`;
    }

    // BẢO MẬT TUYỆT ĐỐI: Chỉ render khối Thông Tin Chủ Đất vào DOM khi currentUserProfile.role === 'quan_ly'
    if (modalOwnerInfoContainer) {
      modalOwnerInfoContainer.innerHTML = '';
      if (isStrictManager()) {
        const ownersMap = getPropertyOwnersMap();
        const ownerRec = ownersMap[item.id] || {};
        const ownerName = ownerRec.ownerName || 'Chưa cập nhật';
        const ownerPhone = ownerRec.ownerPhone || 'Chưa cập nhật';
        const ownerNote = ownerRec.ownerNote || '';

        const wrapper = document.createElement('div');
        wrapper.className = 'p-4 rounded-xl bg-navy-950 border border-gold-500/50 text-white shadow-sm';

        const header = document.createElement('div');
        header.className = 'flex items-center justify-between gap-2 mb-2.5';
        header.innerHTML = `
        <span class="text-xs font-extrabold uppercase tracking-wider text-gold-300">
          Thông Tin Chủ Đất (Bảo Mật • Chỉ Quản Lý)
        </span>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
          quan_ly
        </span>
      `;

        const grid = document.createElement('div');
        grid.className = 'grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm';

        const nameCol = document.createElement('div');
        const nameLabel = document.createElement('span');
        nameLabel.className = 'block text-[11px] text-slate-400';
        nameLabel.textContent = 'Họ tên chủ đất';
        const nameVal = document.createElement('span');
        nameVal.className = 'font-bold text-white mt-0.5 block';
        nameVal.textContent = ownerName;
        nameCol.append(nameLabel, nameVal);

        const phoneCol = document.createElement('div');
        const phoneLabel = document.createElement('span');
        phoneLabel.className = 'block text-[11px] text-slate-400';
        phoneLabel.textContent = 'Số điện thoại chủ đất';
        if (ownerRec.ownerPhone) {
          const phoneLink = document.createElement('a');
          phoneLink.href = `tel:${ownerRec.ownerPhone.replace(/\s+/g, '')}`;
          phoneLink.className = 'font-bold text-gold-300 hover:underline mt-0.5 inline-block';
          phoneLink.textContent = ownerPhone;
          phoneCol.append(phoneLabel, phoneLink);
        } else {
          const phoneVal = document.createElement('span');
          phoneVal.className = 'font-bold text-slate-300 mt-0.5 block';
          phoneVal.textContent = ownerPhone;
          phoneCol.append(phoneLabel, phoneVal);
        }

        grid.append(nameCol, phoneCol);

        if (item.staffCode || item.createdAtVN) {
          const metaRow = document.createElement('div');
          metaRow.className = 'sm:col-span-2 pt-2 border-t border-navy-border/60 flex flex-wrap gap-3 text-[11px] text-slate-300';
          if (item.staffCode) {
            const staffSpan = document.createElement('span');
            staffSpan.textContent = `Mã NV nhập: ${item.staffCode}`;
            metaRow.appendChild(staffSpan);
          }
          if (item.createdAtVN) {
            const timeSpan = document.createElement('span');
            timeSpan.textContent = `Thời gian nhập kho: ${item.createdAtVN}`;
            metaRow.appendChild(timeSpan);
          }
          grid.appendChild(metaRow);
        }

        if (ownerNote) {
          const noteCol = document.createElement('div');
          noteCol.className = 'sm:col-span-2 pt-2 border-t border-navy-border/60';
          const noteLabel = document.createElement('span');
          noteLabel.className = 'block text-[11px] text-slate-400';
          noteLabel.textContent = 'Ghi chú nội bộ / Giá gốc';
          const noteVal = document.createElement('span');
          noteVal.className = 'text-xs text-slate-200 mt-0.5 block';
          noteVal.textContent = ownerNote;
          noteCol.append(noteLabel, noteVal);
          grid.appendChild(noteCol);
        }

        wrapper.append(header, grid);
        modalOwnerInfoContainer.appendChild(wrapper);
        modalOwnerInfoContainer.classList.remove('hidden');
      } else {
        modalOwnerInfoContainer.classList.add('hidden');
      }
    }

    modalBookingForm.reset();
    modalBookingForm.classList.remove('hidden');
    bookingSuccess.classList.add('hidden');
    bookingError.classList.add('hidden');

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('booking-date').value = tomorrow.toISOString().split('T')[0];

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  }

  /**
   * Close property detail modal.
   */
  function closePropertyModal() {
    if (modalOwnerInfoContainer) {
      modalOwnerInfoContainer.innerHTML = '';
      modalOwnerInfoContainer.classList.add('hidden');
    }
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }

  /* =========================================================
     AUTHENTICATION MODAL (DARK NEON SLIDING OVERLAY)
  ========================================================= */

  function showAuthFeedback(el, message, isSuccess) {
    el.textContent = message;
    el.classList.remove('hidden', 'bg-rose-950/80', 'text-rose-300', 'border', 'border-rose-500/50', 'bg-emerald-950/80', 'text-emerald-300', 'border-emerald-500/50');
    if (isSuccess) {
      el.classList.add('bg-emerald-950/80', 'text-emerald-300', 'border', 'border-emerald-500/50');
    } else {
      el.classList.add('bg-rose-950/80', 'text-rose-300', 'border', 'border-rose-500/50');
    }
  }

  /**
   * Cập nhật giao diện Header theo thông tin người dùng và vai trò (quan_ly, nhan_vien, cong_tac_vien, khach_hang)
   */
  function updateHeaderAuthUI(userName, profile = null) {
    if (userName) {
      const role = profile ? profile.role : ROLES.KHACH_HANG;
      const roleLabel = ROLE_LABELS[role] || 'Khách hàng';
      const roleBadgeClass = ROLE_BADGE_CLASSES[role] || ROLE_BADGE_CLASSES.khach_hang;

      openAuthBtn.classList.add('hidden');
      openAuthBtn.classList.remove('sm:inline-flex');
      userBadge.classList.remove('hidden');
      userBadge.classList.add('inline-flex');
      headerUsername.textContent = userName;
      userAvatarInitial.textContent = userName.trim().charAt(0).toUpperCase();

      if (userRoleBadge) {
        userRoleBadge.textContent = roleLabel;
        userRoleBadge.className = `text-[10px] font-bold px-1.5 py-0.5 rounded ${roleBadgeClass}`;
      }

      mobileAuthBtn.classList.add('hidden');
      mobileUserBadge.classList.remove('hidden');
      mobileUserBadge.classList.add('flex');
      mobileUsername.textContent = `Xin chào, ${userName}`;
      if (mobileUserRoleBadge) {
        mobileUserRoleBadge.textContent = roleLabel;
        mobileUserRoleBadge.className = `text-[10px] font-bold mt-0.5 ${roleBadgeClass} px-1.5 py-0.5 rounded w-fit`;
      }

      // Hiển thị nút Quản Trị Viên CHỈ KHI vai trò là quan_ly
      const isManager = canViewOwnerInfo(role);
      if (adminPortalBtn) {
        adminPortalBtn.classList.toggle('hidden', !isManager);
        adminPortalBtn.classList.toggle('inline-flex', isManager);
      }
      if (mobileAdminPortalBtn) {
        mobileAdminPortalBtn.classList.toggle('hidden', !isManager);
        mobileAdminPortalBtn.classList.toggle('flex', isManager);
      }
    } else {
      openAuthBtn.classList.remove('hidden');
      openAuthBtn.classList.add('sm:inline-flex');
      userBadge.classList.add('hidden');
      userBadge.classList.remove('inline-flex');

      mobileAuthBtn.classList.remove('hidden');
      mobileUserBadge.classList.add('hidden');
      mobileUserBadge.classList.remove('flex');

      if (adminPortalBtn) {
        adminPortalBtn.classList.add('hidden');
        adminPortalBtn.classList.remove('inline-flex');
      }
      if (mobileAdminPortalBtn) {
        mobileAdminPortalBtn.classList.add('hidden');
        mobileAdminPortalBtn.classList.remove('flex');
      }
    }
  }

  function openAuthModal(startInSignUp = false) {
    signInFeedback.classList.add('hidden');
    signUpFeedback.classList.add('hidden');
    authContainer.classList.toggle('right-panel-active', startInSignUp);
    authModal.classList.remove('hidden');
    authModal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  }

  function closeAuthModal() {
    authModal.classList.add('hidden');
    authModal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }

  /* =========================================================
     ADMIN PORTAL MODAL LOGIC (QUẢN LÝ THÀNH VIÊN & TRẠNG THÁI)
  ========================================================= */

  function formatRelativeTime(isoString) {
    if (!isoString) return 'Chưa rõ';
    try {
      const d = new Date(isoString);
      const now = new Date();
      const diffMs = now - d;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMins / 60);

      if (diffMins < 2) return 'Vừa mới đây';
      if (diffMins < 60) return `${diffMins} phút trước`;
      if (diffHours < 24) return `${diffHours} giờ trước`;

      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      const hours = String(d.getHours()).padStart(2, '0');
      const mins = String(d.getMinutes()).padStart(2, '0');
      return `${hours}:${mins} - ${day}/${month}/${year}`;
    } catch (e) {
      return isoString;
    }
  }

  function renderAdminMembersTable() {
    const members = getMembersRegistry();
    const searchKeyword = normalizeText(adminSearchInput ? adminSearchInput.value : '');
    const filterRole = adminFilterRole ? adminFilterRole.value : 'all';

    // Thống kê vai trò
    let countAdmin = 0, countStaff = 0, countCtv = 0, countCustomer = 0;
    members.forEach((m) => {
      if (m.role === ROLES.QUAN_LY) countAdmin++;
      else if (m.role === ROLES.NHAN_VIEN) countStaff++;
      else if (m.role === ROLES.CONG_TAC_VIEN) countCtv++;
      else countCustomer++;
    });

    if (statCountAdmin) statCountAdmin.textContent = countAdmin;
    if (statCountStaff) statCountStaff.textContent = countStaff;
    if (statCountCtv) statCountCtv.textContent = countCtv;
    if (statCountCustomer) statCountCustomer.textContent = countCustomer;
    if (adminTotalCount) adminTotalCount.textContent = members.length;

    // Lọc danh sách
    const filtered = members.filter((m) => {
      const matchesRole = filterRole === 'all' || m.role === filterRole;
      const searchable = normalizeText(`${m.name} ${m.email} ${m.phone} ${ROLE_LABELS[m.role] || ''}`);
      const matchesSearch = !searchKeyword || searchable.includes(searchKeyword);
      return matchesRole && matchesSearch;
    });

    if (adminFilterCount) {
      adminFilterCount.textContent = `${filtered.length} / ${members.length} thành viên`;
    }

    if (!adminMembersTbody) return;
    adminMembersTbody.innerHTML = '';

    if (filtered.length === 0) {
      adminMembersTbody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center py-8 text-slate-400">
          Không tìm thấy thành viên nào phù hợp với bộ lọc tìm kiếm.
        </td>
      </tr>
    `;
      return;
    }

    filtered.forEach((m) => {
      const tr = document.createElement('tr');
      const badgeClass = ROLE_BADGE_CLASSES[m.role] || ROLE_BADGE_CLASSES.khach_hang;
      const isOnline = Boolean(m.isOnline);
      const statusHtml = isOnline
        ? `<span class="inline-flex items-center gap-1.5 text-emerald-400 font-bold"><span class="status-dot-online"></span> Đang Online</span>`
        : `<span class="text-slate-400">${formatRelativeTime(m.lastLoginAt)}</span>`;

      tr.innerHTML = `
      <td>
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-full bg-navy-800 border border-gold-500/50 flex items-center justify-center font-bold text-gold-300 text-xs shrink-0">
            ${(m.name || 'U').charAt(0).toUpperCase()}
          </div>
          <div>
            <span class="font-bold text-white block text-sm">${m.name || 'Thành viên'}</span>
            <span class="text-xs text-slate-400 block">${m.email}</span>
          </div>
        </div>
      </td>
      <td class="font-medium text-slate-300">${m.phone || 'Chưa cập nhật'}</td>
      <td>
        <span class="px-2.5 py-1 rounded-full text-xs font-bold ${badgeClass}">
          ${ROLE_LABELS[m.role] || 'Khách hàng'}
        </span>
      </td>
      <td>
        <select class="admin-role-select" data-member-email="${m.email}">
          <option value="quan_ly" ${m.role === 'quan_ly' ? 'selected' : ''}>Quản trị viên (quan_ly)</option>
          <option value="nhan_vien" ${m.role === 'nhan_vien' ? 'selected' : ''}>Nhân viên (nhan_vien)</option>
          <option value="cong_tac_vien" ${m.role === 'cong_tac_vien' ? 'selected' : ''}>Cộng tác viên (cong_tac_vien)</option>
          <option value="khach_hang" ${m.role === 'khach_hang' ? 'selected' : ''}>Khách hàng (khach_hang)</option>
        </select>
      </td>
      <td>${statusHtml}</td>
      <td class="text-slate-400 text-xs">${formatRelativeTime(m.createdAt)}</td>
    `;
      adminMembersTbody.appendChild(tr);
    });

    // Gắn sự kiện đổi vai trò trực tiếp từ bảng quản trị
    adminMembersTbody.querySelectorAll('.admin-role-select').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const email = e.target.dataset.memberEmail;
        const newRole = e.target.value;
        const allMembers = getMembersRegistry();
        const targetMember = allMembers.find((item) => item.email.toLowerCase() === email.toLowerCase());

        if (targetMember) {
          targetMember.role = newRole;
          saveMembersRegistry(allMembers);
          showNotification(`Đã cập nhật vai trò của ${targetMember.name} thành "${ROLE_LABELS[newRole]}".`, 'success');

          // Nếu quản trị viên tự thay đổi quyền của chính mình đang đăng nhập
          if (currentFirebaseUser && currentFirebaseUser.email.toLowerCase() === email.toLowerCase()) {
            currentUserProfile = targetMember;
            updateHeaderAuthUI(currentUserProfile.name, currentUserProfile);
          }

          renderAdminMembersTable();
        }
      });
    });
  }

  function openAdminModal() {
    const currentRole = getCurrentUserRole();
    if (!canViewOwnerInfo(currentRole)) {
      showNotification('Quyền hạn bị từ chối: Khu vực này chỉ dành riêng cho Quản trị viên Vạn Tam An!', 'error');
      return;
    }

    renderAdminMembersTable();
    if (typeof renderAdminArticlesTable === 'function') {
      renderAdminArticlesTable();
    }
    if (adminModal) {
      adminModal.classList.remove('hidden');
      adminModal.classList.add('flex');
      document.body.classList.add('overflow-hidden');
    }
  }

  function closeAdminModal() {
    if (adminModal) {
      adminModal.classList.add('hidden');
      adminModal.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
    }
  }

  /* =========================================================
     INVENTORY IMPORT MODAL (NHẬP KHO / SỬA / XÓA SẢN PHẨM)
  ========================================================= */

  let invGalleryItems = []; // { kind: 'url', url } | { kind: 'file', file, previewUrl, name }

  function clearInvGalleryItems() {
    invGalleryItems.forEach((entry) => {
      if (entry && entry.kind === 'file' && entry.previewUrl) {
        try {
          URL.revokeObjectURL(entry.previewUrl);
        } catch (_) { }
      }
    });
    invGalleryItems = [];
    if (invUploadProgressEl) {
      invUploadProgressEl.textContent = '';
      invUploadProgressEl.classList.add('hidden');
    }
    renderInvImagesPreview();
  }

  function renderInvImagesPreview() {
    if (invImagesCountEl) {
      invImagesCountEl.textContent = `${invGalleryItems.length} / ${MAX_PROPERTY_IMAGES} ảnh`;
    }
    if (!invImagesPreviewEl) return;
    invImagesPreviewEl.innerHTML = '';

    invGalleryItems.forEach((entry, idx) => {
      const src = entry.kind === 'url' ? entry.url : entry.previewUrl;
      const card = document.createElement('div');
      card.className = 'relative aspect-[4/3] rounded-lg overflow-hidden bg-navy-950 border border-navy-border group';

      const img = document.createElement('img');
      img.src = src;
      img.alt = `Ảnh BĐS ${idx + 1}`;
      img.className = 'w-full h-full object-cover';
      img.onerror = () => {
        img.src = DEFAULT_PROPERTY_IMAGE;
      };

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.setAttribute('aria-label', `Xóa ảnh ${idx + 1}`);
      removeBtn.className = 'absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-600/90 hover:bg-rose-500 text-white text-xs font-extrabold flex items-center justify-center shadow cursor-pointer';
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', () => {
        const removed = invGalleryItems.splice(idx, 1)[0];
        if (removed && removed.kind === 'file' && removed.previewUrl) {
          try {
            URL.revokeObjectURL(removed.previewUrl);
          } catch (_) { }
        }
        renderInvImagesPreview();
      });

      const badge = document.createElement('span');
      badge.className = 'absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-navy-950/85 text-[10px] font-bold text-gold-200';
      badge.textContent = idx === 0 ? 'Ảnh đại diện' : `#${idx + 1}`;

      card.append(img, removeBtn, badge);
      invImagesPreviewEl.appendChild(card);
    });
  }

  if (invImageFilesInput) {
    invImageFilesInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []).filter((f) => f.type && f.type.startsWith('image/'));
      if (files.length === 0) {
        e.target.value = '';
        return;
      }
      const remainingSlots = MAX_PROPERTY_IMAGES - invGalleryItems.length;
      if (remainingSlots <= 0) {
        showNotification(`Mỗi sản phẩm BĐS chỉ lưu tối đa ${MAX_PROPERTY_IMAGES} ảnh.`, 'warning');
        e.target.value = '';
        return;
      }
      const accepted = files.slice(0, remainingSlots);
      if (files.length > remainingSlots) {
        showNotification(`Chỉ chọn tối đa ${MAX_PROPERTY_IMAGES} ảnh (đã thêm ${accepted.length} ảnh).`, 'warning');
      }
      accepted.forEach((file) => {
        invGalleryItems.push({
          kind: 'file',
          file: file,
          previewUrl: URL.createObjectURL(file),
          name: file.name
        });
      });
      renderInvImagesPreview();
      e.target.value = '';
    });
  }

  if (invAddUrlBtn) {
    invAddUrlBtn.addEventListener('click', () => {
      const urlInput = document.getElementById('inv-image');
      const urlVal = (urlInput?.value || '').trim();
      if (!urlVal) {
        showNotification('Vui lòng nhập đường dẫn URL ảnh hợp lệ.', 'warning');
        return;
      }
      if (invGalleryItems.length >= MAX_PROPERTY_IMAGES) {
        showNotification(`Đã đạt giới hạn tối đa ${MAX_PROPERTY_IMAGES} ảnh.`, 'warning');
        return;
      }
      invGalleryItems.push({ kind: 'url', url: urlVal });
      if (urlInput) urlInput.value = '';
      renderInvImagesPreview();
    });
  }

  /**
   * Chỉ render khối "Thông Tin Chủ Đất" vào DOM khi currentUserProfile.role === 'quan_ly'.
   * Khách thường, CTV và Nhân viên tuyệt đối không thấy dữ liệu này trong DOM.
   */
  function renderInventoryOwnerSection(ownerName = '', ownerPhone = '', ownerNote = '') {
    if (!invOwnerSectionContainer) return;
    invOwnerSectionContainer.innerHTML = '';

    if (!isStrictManager()) {
      return;
    }

    const box = document.createElement('div');
    box.className = 'p-3.5 rounded-xl bg-navy-900 border border-gold-500/40 space-y-3';
    box.innerHTML = `
      <span class="block text-xs font-bold uppercase tracking-wider text-gold-300">
        Thông Tin Chủ Đất (Bảo mật - Chỉ Quản lý xem được)
      </span>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <input id="inv-owner-name" type="text" placeholder="Họ tên chủ đất (VD: Bác Năm)" class="neon-input" />
        </div>
        <div>
          <input id="inv-owner-phone" type="tel" placeholder="SĐT chủ đất (VD: 0918 xxx xxx)" class="neon-input" />
        </div>
      </div>
      <div>
        <input id="inv-owner-note" type="text" placeholder="Ghi chú chủ đất / Giá gốc / Hoa hồng nội bộ..." class="neon-input" />
      </div>
    `;
    invOwnerSectionContainer.appendChild(box);

    const ownerNameInput = document.getElementById('inv-owner-name');
    const ownerPhoneInput = document.getElementById('inv-owner-phone');
    const ownerNoteInput = document.getElementById('inv-owner-note');
    if (ownerNameInput) ownerNameInput.value = ownerName || '';
    if (ownerPhoneInput) ownerPhoneInput.value = ownerPhone || '';
    if (ownerNoteInput) ownerNoteInput.value = ownerNote || '';
  }

  function openInventoryModal(propertyId = null) {
    if (!currentFirebaseUser) {
      showNotification('Vui lòng đăng nhập tài khoản để sử dụng chức năng Nhập kho sản phẩm!', 'warning');
      openAuthModal(false);
      return;
    }

    const currentRole = getCurrentUserRole();
    if (!canImportInventory(currentRole)) {
      showNotification('Quyền hạn bị từ chối: Chức năng Nhập kho chỉ dành cho Quản trị viên và Nhân viên Vạn Tam An!', 'error');
      return;
    }

    const targetId = typeof propertyId === 'string' && propertyId.trim() ? propertyId.trim() : null;
    if (inventoryImportForm) inventoryImportForm.reset();
    clearInvGalleryItems();

    const invIdEl = document.getElementById('inv-id');
    const invStatusEl = document.getElementById('inv-status');
    const invLegalEl = document.getElementById('inv-legal');
    const invImageEl = document.getElementById('inv-image');

    if (targetId) {
      const list = getPropertiesList();
      const existing = list.find((p) => p.id === targetId);
      if (!existing) {
        showNotification('Không tìm thấy sản phẩm bất động sản cần chỉnh sửa.', 'error');
        return;
      }
      if (invIdEl) invIdEl.value = existing.id;
      document.getElementById('inv-title').value = existing.title || '';
      document.getElementById('inv-type').value = existing.type || 'dat-nen';
      document.getElementById('inv-area').value = existing.areaZone || 'Phường 1 - Trung tâm';
      if (invStatusEl) invStatusEl.value = PROPERTY_STATUSES[existing.status] ? existing.status : 'dang-ban';
      if (invStaffCodeInput) invStaffCodeInput.value = existing.staffCode || '';
      if (invCreatedVnDisplay) {
        invCreatedVnDisplay.innerHTML = `<span>${existing.createdAtVN || 'Chốt lại theo giờ VN khi Lưu'}</span><span class="text-emerald-400 font-bold">GMT+7</span>`;
      }
      document.getElementById('inv-price').value = existing.priceBillion ?? '';
      document.getElementById('inv-size').value = existing.area || '';
      document.getElementById('inv-dimensions').value = existing.dimensions || '';
      if (invLegalEl) invLegalEl.value = existing.legal || '';
      if (invImageEl) invImageEl.value = '';
      document.getElementById('inv-description').value = existing.description || '';

      // Giữ ảnh cũ khi sửa BĐS (lên tới 7 ảnh)
      const oldImages = Array.isArray(existing.images) && existing.images.length > 0
        ? existing.images
        : (existing.image ? [existing.image] : []);
      oldImages.slice(0, MAX_PROPERTY_IMAGES).forEach((url) => {
        if (url && typeof url === 'string') {
          invGalleryItems.push({ kind: 'url', url: url.trim() });
        }
      });
      renderInvImagesPreview();

      const ownersMap = isStrictManager() ? getPropertyOwnersMap() : {};
      const ownerRec = ownersMap[existing.id] || {};
      renderInventoryOwnerSection(
        ownerRec.ownerName || '',
        ownerRec.ownerPhone || '',
        ownerRec.ownerNote || ''
      );

      if (inventoryModalTitle) inventoryModalTitle.textContent = 'Cập Nhật Sản Phẩm Bất Động Sản';
      if (invSubmitBtn) invSubmitBtn.textContent = 'Cập Nhật Sản Phẩm Lên Hệ Thống';
      if (invDeleteBtn) {
        if (isStrictManager()) {
          invDeleteBtn.classList.remove('hidden');
          invDeleteBtn.dataset.deleteId = existing.id;
        } else {
          invDeleteBtn.classList.add('hidden');
          invDeleteBtn.removeAttribute('data-delete-id');
        }
      }
    } else {
      if (invIdEl) invIdEl.value = '';
      if (invStatusEl) invStatusEl.value = 'dang-ban';
      if (invStaffCodeInput) invStaffCodeInput.value = '';
      if (invCreatedVnDisplay) {
        invCreatedVnDisplay.innerHTML = '<span>Tự động chốt theo Asia/Ho_Chi_Minh khi Lưu</span><span class="text-emerald-400 font-bold">GMT+7</span>';
      }
      if (invLegalEl) invLegalEl.value = 'Sổ hồng riêng chính chủ';
      if (invImageEl) invImageEl.value = '';
      renderInventoryOwnerSection('', '', '');

      if (inventoryModalTitle) inventoryModalTitle.textContent = 'Nhập Kho Sản Phẩm Bất Động Sản';
      if (invSubmitBtn) invSubmitBtn.textContent = 'Lưu Sản Phẩm Vào Kho Bất Động Sản';
      if (invDeleteBtn) {
        invDeleteBtn.classList.add('hidden');
        invDeleteBtn.removeAttribute('data-delete-id');
      }
    }

    if (inventoryModal) {
      inventoryModal.classList.remove('hidden');
      inventoryModal.classList.add('flex');
      document.body.classList.add('overflow-hidden');
    }
  }

  function closeInventoryModal() {
    clearInvGalleryItems();
    if (invOwnerSectionContainer) invOwnerSectionContainer.innerHTML = '';
    const invIdEl = document.getElementById('inv-id');
    if (invIdEl) invIdEl.value = '';
    if (inventoryModal) {
      inventoryModal.classList.add('hidden');
      inventoryModal.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
    }
  }

  async function deletePropertyFromInventory(propertyId) {
    if (!isStrictManager()) {
      showNotification('Quyền hạn bị từ chối: Chỉ Quản lý (Admin) mới được phép xóa sản phẩm BĐS!', 'error');
      return;
    }

    const list = getPropertiesList();
    const target = list.find((p) => p.id === propertyId);
    if (!target) return;

    if (!confirm(`Bạn chắc chắn muốn xóa vĩnh viễn sản phẩm "${target.title}"? (Sẽ đồng bộ xóa trên Firestore & Google Sheet)`)) {
      return;
    }

    const ownersMap = getPropertyOwnersMap();
    const deletedOwnerData = ownersMap[propertyId] || {};

    // Ghi nhận ID đã xóa vào localStorage ngay để F5 không khôi phục mẫu
    saveDeletedSampleIds([...getDeletedSampleIds(), propertyId]);

    const nextList = list.filter((p) => p.id !== propertyId);
    savePropertiesList(nextList);

    delete ownersMap[propertyId];
    savePropertyOwnersMap(ownersMap);

    applyFilters();
    closeInventoryModal();

    const cloudOk = await deletePropertyFromFirestore(propertyId);
    await syncPropertyToGoogleSheet('XÓA', {
      ...target,
      createdAtVN: formatVietnamDateTime(new Date())
    }, deletedOwnerData);

    showNotification(
      `Đã xóa vĩnh viễn "${target.title}"${cloudOk ? ' (đã đồng bộ Firestore & Google Sheet).' : ' (đã xóa khỏi bộ nhớ).'}`,
      'info'
    );
  }

        /* =========================================================
           EVENT LISTENERS
        ========================================================= */

        window.addEventListener('scroll', () => {
          header.classList.toggle('scrolled', window.scrollY > 24);
        });

        mobileMenuBtn.addEventListener('click', () => {
          const isOpen = !mobileMenu.classList.contains('hidden');
          mobileMenu.classList.toggle('hidden', isOpen);
          menuIconOpen.classList.toggle('hidden', !isOpen);
          menuIconClose.classList.toggle('hidden', isOpen);
          mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
        });

        document.querySelectorAll('.mobile-nav-link').forEach((link) => {
          link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIconOpen.classList.remove('hidden');
            menuIconClose.classList.add('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
          });
        });

        // Hero Search & Filter Listeners
        heroSearchForm.addEventListener('submit', (e) => {
          e.preventDefault();
          applyFilters({ scrollToResults: true });
        });

        filterAreaSelect.addEventListener('change', () => applyFilters());
        filterTypeSelect.addEventListener('change', () => applyFilters());
        filterPriceSelect.addEventListener('change', () => applyFilters());
        if (filterSizeSelect) filterSizeSelect.addEventListener('change', () => applyFilters());
        if (filterStatusSelect) filterStatusSelect.addEventListener('change', () => applyFilters());
        searchKeywordInput.addEventListener('input', () => applyFilters());

        quickFilterPills.forEach((pill) => {
          pill.addEventListener('click', () => {
            filterTypeSelect.value = pill.dataset.type;
            applyFilters();
          });
        });

        quickStatusPills.forEach((pill) => {
          pill.addEventListener('click', () => {
            if (filterStatusSelect) filterStatusSelect.value = pill.dataset.status;
            applyFilters();
          });
        });

        resetFiltersBtn.addEventListener('click', resetAllFilters);
        emptyResetBtn.addEventListener('click', resetAllFilters);

        // Property Modal & Card Action Listeners
        propertyGrid.addEventListener('click', (e) => {
          const openBtn = e.target.closest('[data-open-modal]');
          if (openBtn) {
            openPropertyModal(openBtn.dataset.openModal);
            return;
          }
          const editBtn = e.target.closest('[data-edit-property]');
          if (editBtn) {
            openInventoryModal(editBtn.dataset.editProperty);
            return;
          }
          const delBtn = e.target.closest('[data-delete-property]');
          if (delBtn) {
            deletePropertyFromInventory(delBtn.dataset.deleteProperty);
          }
        });

        modalCloseBtn.addEventListener('click', closePropertyModal);
        modalBackdrop.addEventListener('click', closePropertyModal);

        // Modal Viewing Schedule Form
        modalBookingForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('booking-name').value.trim();
          const phone = document.getElementById('booking-phone').value.trim();
          const date = document.getElementById('booking-date').value;
          const time = document.getElementById('booking-time').value;
          const propertyTitle = document.getElementById('booking-property-id').value;

          if (!name) {
            bookingError.textContent = 'Vui lòng nhập họ và tên của quý khách.';
            bookingError.classList.remove('hidden');
            return;
          }

          if (!isValidPhone(phone)) {
            bookingError.textContent = 'Vui lòng nhập số điện thoại hợp lệ (VD: 0946 617 017).';
            bookingError.classList.remove('hidden');
            return;
          }

          bookingError.classList.add('hidden');
          modalBookingForm.classList.add('hidden');
          document.getElementById('booking-success-msg').textContent =
            `Cảm ơn ${name} (${phone}). Chuyên viên Vạn Tam An sẽ liên hệ qua số 0946.617.017 để xác nhận lịch xem "${propertyTitle}" vào ${date || 'ngày sớm nhất'} (${time}).`;
          bookingSuccess.classList.remove('hidden');
        });

        // "Đăng tin chính chủ" Action Handler (Enforce Login Check)
        function handlePostOwnerListingAction() {
          const currentRole = getCurrentUserRole();
          if (!canSubmitOwnerListing(currentRole, currentFirebaseUser)) {
            showNotification('Vui lòng đăng nhập tài khoản thật trước khi sử dụng chức năng Đăng tin chính chủ!', 'warning');
            openAuthModal(false);
            return;
          }

          // Nếu đã đăng nhập: cuộn xuống form ký gửi và tự động điền thông tin tài khoản
          const targetSection = document.getElementById('ky-gui-nha-dat');
          if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            const leadNameInput = document.getElementById('lead-name');
            const leadPhoneInput = document.getElementById('lead-phone');
            const leadNeedSelect = document.getElementById('lead-need');
            const leadNoteInput = document.getElementById('lead-note');

            if (leadNameInput && currentUserProfile) leadNameInput.value = currentUserProfile.name || '';
            if (leadPhoneInput && currentUserProfile && currentUserProfile.phone) leadPhoneInput.value = currentUserProfile.phone;
            if (leadNeedSelect) leadNeedSelect.value = 'Ký gửi';
            if (leadNoteInput) {
              leadNoteInput.focus();
              leadNoteInput.placeholder = 'Nhập thông tin BĐS chính chủ cần đăng: Loại hình, vị trí Cao Lãnh, diện tích, giá mong muốn...';
            }
            showNotification('Mời bạn điền thông tin chi tiết để gửi Đăng tin chính chủ!', 'info');
          }
        }

        if (navBtnPostListing) navBtnPostListing.addEventListener('click', handlePostOwnerListingAction);
        if (mobileBtnPostListing) {
          mobileBtnPostListing.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIconOpen.classList.remove('hidden');
            menuIconClose.classList.add('hidden');
            handlePostOwnerListingAction();
          });
        }

        // "Nhập kho sản phẩm" Action Handler (Enforce Login & Role Check)
        if (navBtnImportInventory) navBtnImportInventory.addEventListener('click', openInventoryModal);
        if (btnAdminAddInventory) btnAdminAddInventory.addEventListener('click', openInventoryModal);
        if (mobileBtnImportInventory) {
          mobileBtnImportInventory.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIconOpen.classList.remove('hidden');
            menuIconClose.classList.add('hidden');
            openInventoryModal();
          });
        }

        // Admin Portal Action Handler
        if (adminPortalBtn) adminPortalBtn.addEventListener('click', openAdminModal);
        if (mobileAdminPortalBtn) {
          mobileAdminPortalBtn.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIconOpen.classList.remove('hidden');
            menuIconClose.classList.add('hidden');
            openAdminModal();
          });
        }

        if (adminModalCloseBtn) adminModalCloseBtn.addEventListener('click', closeAdminModal);
        if (adminModalBackdrop) adminModalBackdrop.addEventListener('click', closeAdminModal);

        // Admin Tabs Switching (Thành Viên, Phân Quyền, Quản Lý Tin Tức CMS)
        function switchAdminTab(activeBtn) {
          const tabs = [
            { btn: tabBtnMembers, view: adminViewMembers },
            { btn: tabBtnMatrix, view: adminViewMatrix },
            { btn: tabBtnArticles, view: adminViewArticles }
          ];

          tabs.forEach((item) => {
            if (!item.btn || !item.view) return;
            if (item.btn === activeBtn) {
              item.btn.className = 'px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 border-gold-400 text-gold-300 flex items-center gap-2 cursor-pointer transition-colors';
              item.view.classList.remove('hidden');
            } else {
              item.btn.className = 'px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 border-transparent text-slate-400 hover:text-slate-200 flex items-center gap-2 cursor-pointer transition-colors';
              item.view.classList.add('hidden');
            }
          });

          if (activeBtn === tabBtnArticles && typeof renderAdminArticlesTable === 'function') {
            renderAdminArticlesTable();
          } else if (activeBtn === tabBtnMembers && typeof renderAdminMembersTable === 'function') {
            renderAdminMembersTable();
          }
        }

        if (tabBtnMembers) tabBtnMembers.addEventListener('click', () => switchAdminTab(tabBtnMembers));
        if (tabBtnMatrix) tabBtnMatrix.addEventListener('click', () => switchAdminTab(tabBtnMatrix));
        if (tabBtnArticles) tabBtnArticles.addEventListener('click', () => switchAdminTab(tabBtnArticles));

        if (adminSearchInput) adminSearchInput.addEventListener('input', renderAdminMembersTable);
        if (adminFilterRole) adminFilterRole.addEventListener('change', renderAdminMembersTable);

        // Inventory Modal Form Handler (Thêm mới / Chỉnh sửa / Xóa -> cache localStorage + Firestore "properties")
        if (inventoryModalCloseBtn) inventoryModalCloseBtn.addEventListener('click', closeInventoryModal);
        if (inventoryModalBackdrop) inventoryModalBackdrop.addEventListener('click', closeInventoryModal);
        if (invDeleteBtn) {
          invDeleteBtn.addEventListener('click', () => {
            const deleteId = invDeleteBtn.dataset.deleteId;
            if (deleteId) deletePropertyFromInventory(deleteId);
          });
        }

        if (inventoryImportForm) {
          inventoryImportForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const currentRole = getCurrentUserRole();
            if (!canImportInventory(currentRole)) {
              showNotification('Quyền hạn bị từ chối: Bạn không có quyền nhập kho sản phẩm!', 'error');
              return;
            }

            const existingId = (document.getElementById('inv-id')?.value || '').trim();
            const isEdit = Boolean(existingId);
            const title = document.getElementById('inv-title').value.trim();
            const type = document.getElementById('inv-type').value;
            const areaZone = document.getElementById('inv-area').value;
            const statusVal = document.getElementById('inv-status')?.value || 'dang-ban';
            const status = PROPERTY_STATUSES[statusVal] ? statusVal : 'dang-ban';
            const staffCode = (invStaffCodeInput?.value || '').trim().toUpperCase();
            const price = parseFloat(document.getElementById('inv-price').value);
            const rawSize = document.getElementById('inv-size').value.trim();
            const size = rawSize && !/m²|m2/i.test(rawSize) ? `${rawSize} m²` : rawSize;
            const dimensions = document.getElementById('inv-dimensions').value.trim() || 'Chuẩn quy hoạch';
            const legal = (document.getElementById('inv-legal')?.value || '').trim() || 'Sổ hồng riêng chính chủ';
            const pendingImageUrl = (document.getElementById('inv-image')?.value || '').trim();
            const desc = document.getElementById('inv-description').value.trim();

            if (!title || !staffCode || isNaN(price) || !size) {
              showNotification('Vui lòng điền đầy đủ Tiêu đề, Mã nhân viên nhập, Giá và Diện tích (*)', 'warning');
              if (!staffCode && invStaffCodeInput) invStaffCodeInput.focus();
              return;
            }

            // Chốt thời gian thực theo giờ Việt Nam (Asia/Ho_Chi_Minh) ngay lúc bấm Lưu
            const submitDate = new Date();
            const nowISO = submitDate.toISOString();
            const nowVN = formatVietnamDateTime(submitDate);

            // Nếu người dùng có dán URL vào ô #inv-image mà chưa bấm "+ Thêm", tự gộp nếu còn slot
            if (pendingImageUrl && invGalleryItems.length < MAX_PROPERTY_IMAGES) {
              const alreadyExists = invGalleryItems.some(
                (entry) => entry.kind === 'url' && entry.url === pendingImageUrl
              );
              if (!alreadyExists) {
                invGalleryItems.push({ kind: 'url', url: pendingImageUrl });
              }
            }

            // Khóa nút Lưu/Xóa trong suốt quá trình nén & upload tuần tự từng ảnh
            if (invSubmitBtn) {
              invSubmitBtn.disabled = true;
              invSubmitBtn.classList.add('opacity-70', 'cursor-not-allowed');
              invSubmitBtn.textContent = 'Đang xử lý & tải ảnh...';
            }
            if (invDeleteBtn) invDeleteBtn.disabled = true;

            const uploadedUrls = [];
            const fileEntries = invGalleryItems.filter((entry) => entry.kind === 'file');
            let fileUploadIndex = 0;

            try {
              for (const entry of invGalleryItems.slice(0, MAX_PROPERTY_IMAGES)) {
                if (entry.kind === 'url') {
                  uploadedUrls.push(entry.url);
                } else if (entry.kind === 'file') {
                  const url = await uploadCompressedImageToWebhook(
                    entry.file,
                    fileUploadIndex,
                    fileEntries.length
                  );
                  uploadedUrls.push(url);
                  fileUploadIndex++;
                }
              }
            } catch (uploadErr) {
              console.error('Lỗi upload ảnh BĐS:', uploadErr);
              if (invUploadProgressEl) {
                invUploadProgressEl.textContent = `Lỗi tải ảnh: ${uploadErr.message}`;
                invUploadProgressEl.classList.remove('hidden');
              }
              if (invSubmitBtn) {
                invSubmitBtn.disabled = false;
                invSubmitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
                invSubmitBtn.textContent = isEdit ? 'Cập Nhật Sản Phẩm Lên Hệ Thống' : 'Lưu Sản Phẩm Vào Kho Bất Động Sản';
              }
              if (invDeleteBtn) invDeleteBtn.disabled = false;
              showNotification(`Tải ảnh thất bại: ${uploadErr.message}. Vui lòng thử lại!`, 'error');
              return;
            }

            const finalImages =
              uploadedUrls.length > 0
                ? uploadedUrls.slice(0, MAX_PROPERTY_IMAGES)
                : [DEFAULT_PROPERTY_IMAGE];

            const typeLabelsMap = {
              'dat-nen': 'Đất nền',
              'nha-pho': 'Nhà phố',
              'dat-vuon': 'Đất vườn',
              'dat-ruong': 'Đất ruộng',
              'kho-xuong': 'Kho xưởng'
            };

            const list = getPropertiesList();
            const existingIdx = isEdit ? list.findIndex((p) => p.id === existingId) : -1;
            const existingItem = existingIdx >= 0 ? list[existingIdx] : null;
            const propertyId = existingItem ? existingItem.id : 'vta-' + Date.now();

            const propertyRecord = {
              id: propertyId,
              title: title,
              type: type,
              typeLabel: typeLabelsMap[type] || 'Bất động sản',
              areaZone: areaZone,
              status: status,
              staffCode: staffCode,
              badge: existingItem ? existingItem.badge || 'Thẩm định' : 'Mới nhập kho',
              priceBillion: price,
              priceText: `${price.toLocaleString('vi-VN')} Tỷ VNĐ`,
              area: size,
              dimensions: dimensions,
              direction: existingItem ? existingItem.direction || 'Đông Nam' : 'Đông Nam',
              road: existingItem ? existingItem.road || 'Đường thông thoáng' : 'Đường thông thoáng',
              legal: legal,
              location: `${areaZone}, TP. Cao Lãnh, Đồng Tháp`,
              images: finalImages,
              image: finalImages[0],
              description:
                desc ||
                `Sản phẩm bất động sản tại ${areaZone}, TP. Cao Lãnh được thẩm định và nhập kho bởi chuyên viên Vạn Tam An.`,
              createdAt: existingItem ? existingItem.createdAt || nowISO : nowISO,
              createdAtVN: existingItem ? existingItem.createdAtVN || nowVN : nowVN,
              updatedAt: nowISO,
              updatedAtVN: nowVN
            };

            // Chỉ Quản lý mới có quyền đọc/ghi Thông Tin Chủ Đất
            let ownerData = null;
            if (isStrictManager()) {
              const ownerName = (document.getElementById('inv-owner-name')?.value || '').trim();
              const ownerPhone = (document.getElementById('inv-owner-phone')?.value || '').trim();
              const ownerNote = (document.getElementById('inv-owner-note')?.value || '').trim();
              ownerData = { ownerName, ownerPhone, ownerNote };
              const ownersMap = getPropertyOwnersMap();
              ownersMap[propertyId] = ownerData;
              savePropertyOwnersMap(ownersMap);
            }

            if (existingIdx >= 0) {
              list[existingIdx] = propertyRecord;
            } else {
              list.unshift(propertyRecord);
            }
            savePropertiesList(list);
            applyFilters({ scrollToResults: !isEdit });

            if (invSubmitBtn) {
              invSubmitBtn.disabled = true;
              invSubmitBtn.textContent = 'Đang đồng bộ Firestore & Google Sheet...';
            }
            const cloudSuccess = await savePropertyToFirestore(propertyRecord, ownerData);
            await syncPropertyToGoogleSheet(isEdit ? 'CẬP NHẬT' : 'NHẬP MỚI', propertyRecord, ownerData || {});

            if (invSubmitBtn) {
              invSubmitBtn.disabled = false;
              invSubmitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
              invSubmitBtn.textContent = isEdit ? 'Cập Nhật Sản Phẩm Lên Hệ Thống' : 'Lưu Sản Phẩm Vào Kho Bất Động Sản';
            }
            if (invDeleteBtn) invDeleteBtn.disabled = false;

            closeInventoryModal();
            const actionLabel = isEdit ? 'Đã cập nhật sản phẩm' : 'Đã nhập kho thành công sản phẩm';
            const cloudSuffix = cloudSuccess
              ? ' (đã đồng bộ Firestore & Google Sheet).'
              : ' (đã lưu bộ nhớ cục bộ & gửi Google Sheet).';
            showNotification(`${actionLabel}: "${title}"${cloudSuffix}`, 'success');
          });
        }

        // Lead Capture Form (Bắt buộc Đăng nhập tài khoản thật)
        leadForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const currentRole = getCurrentUserRole();

          // Bắt buộc đăng nhập tài khoản thật trước khi gửi đăng tin / ký gửi chính chủ
          if (!canSubmitOwnerListing(currentRole, currentFirebaseUser)) {
            leadError.textContent = 'Bắt buộc đăng nhập tài khoản thật trước khi gửi Đăng tin / Ký gửi chính chủ!';
            leadError.classList.remove('hidden');
            showNotification('Vui lòng đăng nhập tài khoản trước khi gửi yêu cầu ký gửi / đăng tin!', 'warning');
            setTimeout(() => openAuthModal(false), 900);
            return;
          }

          const name = document.getElementById('lead-name').value.trim();
          const phone = document.getElementById('lead-phone').value.trim();
          const need = document.getElementById('lead-need').value;

          if (!name) {
            leadError.textContent = 'Vui lòng nhập họ và tên để chuyên viên Vạn Tam An tiện xưng hô.';
            leadError.classList.remove('hidden');
            return;
          }

          if (!isValidPhone(phone)) {
            leadError.textContent = 'Số điện thoại chưa đúng định dạng Việt Nam (VD: 0946 617 017).';
            leadError.classList.remove('hidden');
            return;
          }

          leadError.classList.add('hidden');
          leadForm.classList.add('hidden');
          leadSuccessText.textContent =
            `Chào ${name}, yêu cầu "${need}" qua số ${phone} đã được chuyển tới Văn phòng Vạn Tam An (PG4-11A Trương Định, Cao Lãnh). Chuyên viên sẽ gọi lại trong vòng 15 phút.`;
          leadSuccess.classList.remove('hidden');
          showNotification('Đã gửi thông tin đăng tin / ký gửi chính chủ thành công!', 'success');
        });

        leadResetBtn.addEventListener('click', () => {
          leadForm.reset();
          leadSuccess.classList.add('hidden');
          leadForm.classList.remove('hidden');
        });

        // Auth Modal Open / Close / Slide Listeners
        openAuthBtn.addEventListener('click', () => openAuthModal(false));
        mobileAuthBtn.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          menuIconOpen.classList.remove('hidden');
          menuIconClose.classList.add('hidden');
          openAuthModal(false);
        });
        authCloseBtn.addEventListener('click', closeAuthModal);
        authBackdrop.addEventListener('click', closeAuthModal);

        switchToSignUpBtn.addEventListener('click', () => {
          authContainer.classList.add('right-panel-active');
        });

        switchToSignInBtn.addEventListener('click', () => {
          authContainer.classList.remove('right-panel-active');
        });

        mobileToSignUpBtn.addEventListener('click', () => {
          authContainer.classList.add('right-panel-active');
        });

        mobileToSignInBtn.addEventListener('click', () => {
          authContainer.classList.remove('right-panel-active');
        });

        function getFirebaseAuthErrorMessage(error) {
          const code = error && error.code ? error.code : '';
          switch (code) {
            case 'auth/invalid-email':
              return 'Địa chỉ email không đúng định dạng.';
            case 'auth/user-disabled':
              return 'Tài khoản này đã bị tạm khóa. Vui lòng liên hệ Vạn Tam An.';
            case 'auth/user-not-found':
              return 'Email này chưa được đăng ký tài khoản.';
            case 'auth/wrong-password':
              return 'Mật khẩu không chính xác. Vui lòng kiểm tra lại.';
            case 'auth/invalid-credential':
            case 'auth/invalid-login-credentials':
              return 'Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại.';
            case 'auth/email-already-in-use':
              return 'Email này đã được đăng ký trước đó. Vui lòng chuyển sang Đăng nhập.';
            case 'auth/weak-password':
              return 'Mật khẩu quá yếu. Vui lòng nhập tối thiểu 6 ký tự.';
            case 'auth/too-many-requests':
              return 'Bạn đã thao tác quá nhiều lần. Vui lòng đợi ít phút rồi thử lại.';
            case 'auth/network-request-failed':
              return 'Không thể kết nối mạng. Vui lòng kiểm tra Internet và thử lại.';
            case 'auth/operation-not-allowed':
              return 'Đăng nhập Email/Mật khẩu chưa được bật trong Firebase Console.';
            default:
              return `Không thể xác thực tài khoản (${code || 'lỗi hệ thống'}). Vui lòng thử lại.`;
          }
        }

        function setAuthButtonLoading(button, isLoading, defaultText, loadingText) {
          if (!button) return;
          button.disabled = isLoading;
          button.textContent = isLoading ? loadingText : defaultText;
          button.classList.toggle('opacity-70', isLoading);
          button.classList.toggle('cursor-not-allowed', isLoading);
        }

        let isRegisteringProfile = false;

        // Handle Sign In Submit (Firebase Email/Password)
        signInForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          const email = document.getElementById('signin-account').value.trim();
          const password = document.getElementById('signin-password').value;
          const rememberMe = document.getElementById('signin-remember').checked;

          if (!email || !email.includes('@')) {
            showAuthFeedback(signInFeedback, 'Vui lòng nhập địa chỉ email hợp lệ.', false);
            return;
          }

          if (password.length < 6) {
            showAuthFeedback(signInFeedback, 'Mật khẩu phải có tối thiểu 6 ký tự.', false);
            return;
          }

          if (!firebaseAuth) {
            showAuthFeedback(signInFeedback, 'Không thể tải thư viện Firebase. Vui lòng kiểm tra kết nối Internet.', false);
            return;
          }

          setAuthButtonLoading(signInSubmitBtn, true, 'Đăng Nhập', 'Đang đăng nhập...');
          try {
            try {
              const persistence = rememberMe
                ? firebase.auth.Auth.Persistence.LOCAL
                : firebase.auth.Auth.Persistence.SESSION;
              await firebaseAuth.setPersistence(persistence);
            } catch (_) {
              // Fallback safely if browser blocks custom persistence (e.g. strict privacy mode)
            }

            const credential = await firebaseAuth.signInWithEmailAndPassword(email, password);
            const user = credential.user;
            currentFirebaseUser = user;

            // Đồng bộ trạng thái đăng nhập vào hệ thống thành viên
            const profile = syncMemberSession(email, {
              name: user.displayName || email.split('@')[0],
              isOnline: true
            });
            currentUserProfile = profile;

            const displayName = profile.name || user.displayName || email.split('@')[0];
            updateHeaderAuthUI(displayName, profile);
            syncPropertiesFromFirestore();
            syncArticlesFromFirestore();
            applyFilters();
            showAuthFeedback(signInFeedback, `Đăng nhập thành công! Chào mừng ${displayName} (${ROLE_LABELS[profile.role]}) đến với Vạn Tam An.`, true);
            showNotification(`Đăng nhập thành công với vai trò: ${ROLE_LABELS[profile.role]}!`, 'success');

            setTimeout(() => {
              signInForm.reset();
              closeAuthModal();
            }, 900);
          } catch (error) {
            showAuthFeedback(signInFeedback, getFirebaseAuthErrorMessage(error), false);
          } finally {
            setAuthButtonLoading(signInSubmitBtn, false, 'Đăng Nhập', 'Đang đăng nhập...');
          }
        });

        // Handle Sign Up Submit (Firebase createUserWithEmailAndPassword + updateProfile + Role assignment)
        signUpForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          const name = document.getElementById('signup-name').value.trim();
          const phone = document.getElementById('signup-phone').value.trim();
          const email = document.getElementById('signup-email').value.trim();
          const password = document.getElementById('signup-password').value;
          const roleSelect = document.getElementById('signup-role');
          const chosenRole = roleSelect ? roleSelect.value : ROLES.KHACH_HANG;

          if (!name) {
            showAuthFeedback(signUpFeedback, 'Vui lòng nhập họ và tên của quý khách.', false);
            return;
          }
          if (phone && !isValidPhone(phone)) {
            showAuthFeedback(signUpFeedback, 'Số điện thoại chưa đúng định dạng (VD: 0946 617 017).', false);
            return;
          }
          if (!email || !email.includes('@')) {
            showAuthFeedback(signUpFeedback, 'Vui lòng nhập địa chỉ email hợp lệ.', false);
            return;
          }
          if (password.length < 6) {
            showAuthFeedback(signUpFeedback, 'Mật khẩu quá yếu, cần có ít nhất 6 ký tự.', false);
            return;
          }

          if (!firebaseAuth) {
            showAuthFeedback(signUpFeedback, 'Không thể tải thư viện Firebase. Vui lòng kiểm tra kết nối Internet.', false);
            return;
          }

          setAuthButtonLoading(signUpSubmitBtn, true, 'Đăng Ký Ngay', 'Đang tạo tài khoản...');
          isRegisteringProfile = true;
          try {
            const credential = await firebaseAuth.createUserWithEmailAndPassword(email, password);
            await credential.user.updateProfile({ displayName: name });
            currentFirebaseUser = credential.user;

            // Lưu người dùng vào danh sách thành viên với vai trò đã chọn
            const profile = syncMemberSession(email, {
              name: name,
              phone: phone,
              role: chosenRole,
              isOnline: true
            });
            currentUserProfile = profile;

            updateHeaderAuthUI(name, profile);
            syncPropertiesFromFirestore();
            syncArticlesFromFirestore();
            applyFilters();
            showAuthFeedback(signUpFeedback, `Đăng ký thành công! Chào mừng ${name} (${ROLE_LABELS[profile.role]}) gia nhập Bất động sản Vạn Tam An.`, true);
            showNotification(`Chào mừng ${name}! Bạn đã đăng ký thành công vai trò: ${ROLE_LABELS[profile.role]}.`, 'success');

            setTimeout(() => {
              signUpForm.reset();
              closeAuthModal();
            }, 950);
          } catch (error) {
            showAuthFeedback(signUpFeedback, getFirebaseAuthErrorMessage(error), false);
          } finally {
            isRegisteringProfile = false;
            setAuthButtonLoading(signUpSubmitBtn, false, 'Đăng Ký Ngay', 'Đang tạo tài khoản...');
          }
        });

        // Logout handlers (Firebase signOut)
        async function handleLogout() {
          if (currentFirebaseUser && currentFirebaseUser.email) {
            syncMemberSession(currentFirebaseUser.email, { isOnline: false });
          }
          currentFirebaseUser = null;
          currentUserProfile = null;

          if (firebaseAuth) {
            try {
              await firebaseAuth.signOut();
            } catch (error) {
              console.error('Lỗi khi đăng xuất:', error);
            }
          }

          updateHeaderAuthUI(null, null);
          clearPropertyOwnersCache();
          closePropertyModal();
          closeAdminModal();
          closeInventoryModal();
          applyFilters();
          showNotification('Đã đăng xuất tài khoản an toàn.', 'info');
        }

        logoutBtn.addEventListener('click', handleLogout);
        mobileLogoutBtn.addEventListener('click', handleLogout);

        // Global Escape Key for Modals
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            if (modal && !modal.classList.contains('hidden')) closePropertyModal();
            if (authModal && !authModal.classList.contains('hidden')) closeAuthModal();
            if (adminModal && !adminModal.classList.contains('hidden')) closeAdminModal();
            if (inventoryModal && !inventoryModal.classList.contains('hidden')) closeInventoryModal();
            if (articleEditorModal && !articleEditorModal.classList.contains('hidden')) closeArticleEditor();
            if (articleDetailModal && !articleDetailModal.classList.contains('hidden')) closeArticleDetail();
          }
        });

        /* =========================================================
           CMS MODULE: QUẢN LÝ TIN TỨC & CẨM NANG BẤT ĐỘNG SẢN VẠN TAM AN
        ========================================================= */
        const ARTICLES_CACHE_KEY = 'vta_articles_cache_v1';
        const FIRESTORE_ARTICLES_COLLECTION = 'vta_articles';

        const ARTICLE_CATEGORIES = {
          'phap-ly': {
            label: 'Pháp lý',
            badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
            clientBadgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200'
          },
          'ha-tang': {
            label: 'Hạ tầng',
            badgeClass: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
            clientBadgeClass: 'bg-blue-50 text-blue-800 border-blue-200'
          },
          'dau-tu': {
            label: 'Đầu tư',
            badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
            clientBadgeClass: 'bg-amber-50 text-amber-800 border-amber-200'
          },
          'thi-truong': {
            label: 'Thị trường',
            badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
            clientBadgeClass: 'bg-purple-50 text-purple-800 border-purple-200'
          },
          'cam-nang': {
            label: 'Cẩm nang',
            badgeClass: 'bg-gold-500/20 text-gold-300 border-gold-500/40',
            clientBadgeClass: 'bg-amber-50 text-amber-900 border-amber-200'
          }
        };

        const DEFAULT_ARTICLES = [
          {
            id: 'art-01',
            title: 'Lưu Ý Vàng Khi Thẩm Định Sổ Hồng & Đất Nông Nghiệp Tại Cao Lãnh 2026',
            slug: 'luu-y-vang-tham-dinh-so-hong-dat-nong-nghiep-cao-lanh',
            category: 'phap-ly',
            summary: 'Hướng dẫn chi tiết cách kiểm tra ranh giới thửa đất, điều kiện nhận chuyển nhượng đất lúa, đất trồng cây lâu năm và hạn mức chuyển đổi mục đích sử dụng thổ cư an toàn tuyệt đối.',
            coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
            sourceName: 'Báo Đồng Tháp & Ban Pháp Lý Vạn Tam An',
            sourceUrl: 'https://baodongthap.vn',
            isPinned: true,
            status: 'xuat_ban',
            author: 'Ban Quản Trị Vạn Tam An',
            authorEmail: 'trumbds102@gmail.com',
            views: 1420,
            readTime: '5 phút đọc',
            createdAt: '2026-10-15T08:30:00Z',
            updatedAt: '2026-11-20T14:00:00Z',
            content: `
      <h2>1. Kiểm Tra Ranh Giới Địa Chính Và Trích Lục Thửa Đất</h2>
      <p>Khi giao dịch bất động sản tại địa bàn TP. Cao Lãnh cũng như các huyện lân cận như Huyện Cao Lãnh, Lấp Vò, Thanh Bình, bước đầu tiên nhà đầu tư cần thực hiện là trích lục bản đồ địa chính tại Chi nhánh Văn phòng Đăng ký Đất đai.</p>
      <blockquote>"Tuyệt đối không mua bán chỉ qua lời chỉ ranh của người bán hoặc giấy viết tay chưa công chứng. Cần đối chiếu tọa độ VN-2000 ghi trên trang 3 và trang 4 của Giấy chứng nhận quyền sử dụng đất."</blockquote>
      <p>Việc đo đạc lại hiện trạng thực tế giúp tránh tranh chấp ranh giới với các hộ liền kề, đặc biệt đối với đất vườn và đất ruộng diện tích lớn tại các xã Tịnh Thới, Tân Thuận Tây, Mỹ Trà.</p>
      <h2>2. Hạn Mức Chuyển Mục Đích Lên Thổ Cư (ONT / ODT)</h2>
      <p>Theo kế hoạch sử dụng đất hàng năm của TP. Cao Lãnh, khu vực đất nằm trong chỉ giới quy hoạch đất ở đô thị (ODT) hoặc đất ở nông thôn (ONT) mới đủ điều kiện nộp hồ sơ xin chuyển đổi mục đích. Chi phí chuyển đổi và thuế sử dụng đất được căn cứ theo bảng giá đất mới nhất của UBND Tỉnh Đồng Tháp ban hành.</p>
      <h2>3. Lời Khuyên Từ Chuyên Gia Vạn Tam An</h2>
      <p>Trước khi đặt cọc, quý khách hàng nên liên hệ trực tiếp với bộ phận pháp lý của Vạn Tam An để được hỗ trợ thẩm định quy hoạch, kiểm tra tình trạng ngăn chặn giao dịch và hỗ trợ thủ tục công chứng sang tên trọn gói an toàn tuyệt đối.</p>
    `
          },
          {
            id: 'art-02',
            title: 'Cao Tốc Cao Lãnh - An Hữu & Mỹ An - Cao Lãnh: Lực Đẩy Hạ Tầng BĐS Đồng Tháp',
            slug: 'cao-toc-cao-lanh-an-huu-my-an-cao-lanh-dong-thap',
            category: 'ha-tang',
            summary: 'Đánh giá tiến độ thi công dự án thành phần cao tốc kết nối trục động lực miền Tây, rút ngắn thời gian di chuyển từ TP.HCM về Cao Lãnh xuống chỉ còn hơn 90 phút.',
            coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
            sourceName: 'Cổng Thông Tin Điện Tử Tỉnh Đồng Tháp',
            sourceUrl: 'https://dongthap.gov.vn',
            isPinned: true,
            status: 'xuat_ban',
            author: 'Khối Nghiên Cứu Thị Trường Vạn Tam An',
            authorEmail: 'trumbds102@gmail.com',
            views: 1850,
            readTime: '6 phút đọc',
            createdAt: '2026-10-28T09:15:00Z',
            updatedAt: '2026-11-22T10:30:00Z',
            content: `
      <h2>1. Quy Mô Tuyến Cao Tốc Huyết Mạch</h2>
      <p>Tuyến cao tốc Cao Lãnh - An Hữu với chiều dài hơn 27km có tổng mức đầu tư hơn 5.800 tỷ đồng đang được tăng tốc thi công để hoàn thành đúng tiến độ. Cùng với tuyến cao tốc Mỹ An - Cao Lãnh chuẩn bị khởi công, Đồng Tháp sẽ chính thức được nối thông với mạng lưới cao tốc Bắc - Nam phía Đông.</p>
      <div class="video-responsive">
        <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Tiến độ hạ tầng cao tốc Đồng Tháp" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
      <h2>2. Tác Động Trực Tiếp Đến Giá Trị Nhà Đất Trung Tâm</h2>
      <p>Sự bứt phá về giao thông giúp bất động sản thương mại tại khu Vincom Plaza Cao Lãnh (đường Trương Định), khu dân cư Mỹ Phú, Hòa Thuận và khu công nghiệp Trần Quốc Toản gia tăng tính thanh khoản rõ rệt. Quỹ đất công nghiệp, logistics kho xưởng cập trục Quốc lộ 30 đang nhận được sự quan tâm mạnh mẽ từ các doanh nghiệp chế biến nông sản xuất khẩu.</p>
      <blockquote>"Hạ tầng đi trước một bước sẽ mở đường cho dòng vốn đầu tư dài hạn đổ về vùng lõi sen hồng Đồng Tháp."</blockquote>
    `
          },
          {
            id: 'art-03',
            title: 'Xu Hướng Đầu Tư Nhà Vườn Xoài Cát Chu Sinh Thái Cù Lao Tịnh Thới',
            slug: 'xu-huong-dau-tu-nha-vuon-xoai-cat-chu-tinh-thoi',
            category: 'dau-tu',
            summary: 'Nhà vườn sinh thái ven sông Tiền với vườn xoài Cát Chu đang cho thu hoạch ổn định là lựa chọn tích sản nghỉ dưỡng được giới đầu tư TP.HCM và Cần Thơ săn đón.',
            coverImage: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
            sourceName: 'Tạp Chí Bất Động Sản Việt Nam',
            sourceUrl: 'https://reatimes.vn',
            isPinned: false,
            status: 'xuat_ban',
            author: 'Nguyễn Văn Minh (Phòng KD Vạn Tam An)',
            authorEmail: 'minh.nguyen@vantaman.vn',
            views: 890,
            readTime: '4 phút đọc',
            createdAt: '2026-11-05T14:20:00Z',
            updatedAt: '2026-11-24T16:00:00Z',
            content: `
      <h2>1. Lợi Thế Độc Nhất Vô Nhị Của Đất Cù Lao Ven Sông</h2>
      <p>Cù lao Tịnh Thới được bao bọc bởi dòng sông Tiền hiền hòa, thổ nhưỡng phù sa màu mỡ bậc nhất vùng Đồng bằng sông Cửu Long. Đây là thủ phủ của giống xoài Cát Chu nức tiếng đạt tiêu chuẩn xuất khẩu sang các thị trường khó tính như Nhật Bản, Hoa Kỳ.</p>
      <p>Mô hình nhà vườn vừa nghỉ dưỡng sinh thái cuối tuần, vừa thu hoạch trái cây và khai thác homestay trải nghiệm đang chứng minh tỷ suất sinh lời kép: tăng giá trị tài sản gắn liền với đất và mang lại dòng tiền khai thác đều đặn mỗi vụ mùa.</p>
      <h2>2. Các Tiêu Chí Chọn Mua Đất Vườn Đạt Chuẩn</h2>
      <ul>
        <li>Đường đan hoặc đường ô tô tiếp cận tận cổng vườn tối thiểu 3.5m - 4.5m.</li>
        <li>Có một phần diện tích đất thổ cư (từ 100m² - 200m²) để xây dựng nhà ở hợp pháp.</li>
        <li>Hệ thống kênh rạch tưới tiêu tự nhiên không bị phèn mặn quanh năm.</li>
      </ul>
    `
          },
          {
            id: 'art-04',
            title: 'Bản Đồ Quy Hoạch Đô Thị TP. Cao Lãnh Đến Năm 2030: Điểm Tựa Phát Triển',
            slug: 'ban-do-quy-hoach-do-thi-tp-cao-lanh-den-nam-2030',
            category: 'thi-truong',
            summary: 'Phân tích định hướng mở rộng không gian đô thị Cao Lãnh về phía Đông Bắc và Tây Nam, kết nối liên vùng đô thị Sa Đéc và trung tâm logistics sông Tiền.',
            coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
            sourceName: 'Sở Xây Dựng Tỉnh Đồng Tháp',
            sourceUrl: 'https://sxd.dongthap.gov.vn',
            isPinned: false,
            status: 'xuat_ban',
            author: 'Ban Quản Trị Vạn Tam An',
            authorEmail: 'trumbds102@gmail.com',
            views: 1120,
            readTime: '7 phút đọc',
            createdAt: '2026-11-10T11:00:00Z',
            updatedAt: '2026-11-25T08:00:00Z',
            content: `
      <h2>1. Định Hướng Đô Thị Loại I Văn Minh - Xanh - Hiện Đại</h2>
      <p>TP. Cao Lãnh đang tập trung các nguồn lực để nâng cấp hạ tầng khung nhằm phấn đấu trở thành đô thị loại I trước năm 2030. Trọng tâm quy hoạch mở rộng tập trung vào trục phát triển theo Quốc lộ 30 tuyến tránh và hành lang sông Tiền.</p>
      <p>Các khu đô thị mới như KDC Mỹ Phú, KDC Hòa Thuận và khu tái định cư Mỹ Trà đang được đầu tư hệ thống cáp điện ngầm, công viên cây xanh và hồ điều hòa đồng bộ.</p>
    `
          },
          {
            id: 'art-05',
            title: 'Cẩm Nang Thủ Tục Chuyển Mục Đích Đất Lúa, Đất Vườn Sang Đất Thổ Cư 2026',
            slug: 'cam-nang-thu-tuc-chuyen-muc-dich-dat-lua-dat-vuon-tho-cu',
            category: 'cam-nang',
            summary: 'Quy trình 5 bước nộp hồ sơ xin phép chuyển mục đích sử dụng đất tại bộ phận Một Cửa UBND TP. Cao Lãnh và cách tính thuế trước bạ, tiền sử dụng đất mới nhất.',
            coverImage: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1000&q=80',
            sourceName: 'Cẩm Nang Pháp Lý Đất Đai - Vạn Tam An',
            sourceUrl: 'https://baodongthap.vn',
            isPinned: false,
            status: 'xuat_ban',
            author: 'Lê Thị Thu Cúc (Tư Vấn Pháp Lý)',
            authorEmail: 'cuc.le@vantaman.vn',
            views: 940,
            readTime: '5 phút đọc',
            createdAt: '2026-11-18T16:30:00Z',
            updatedAt: '2026-11-26T09:30:00Z',
            content: `
      <h2>1. Điều Kiện Được Phép Chuyển Mục Đích</h2>
      <p>Đất xin chuyển mục đích phải phù hợp với quy hoạch sử dụng đất cấp huyện đã được UBND Tỉnh phê duyệt, không có tranh chấp hoặc bị kê biên thi hành án.</p>
      <h2>2. Bộ Hồ Sơ Cần Chuẩn Bị</h2>
      <ul>
        <li>Đơn xin chuyển mục đích sử dụng đất theo mẫu chuẩn.</li>
        <li>Bản gốc Giấy chứng nhận quyền sử dụng đất (Sổ hồng/Sổ đỏ).</li>
        <li>Bản trích lục bản đồ địa chính mới nhất.</li>
        <li>Căn cước công dân gắn chip của người đứng tên quyền sử dụng đất.</li>
      </ul>
      <blockquote>"Thời gian giải quyết thông thường từ 15 đến 20 ngày làm việc kể từ ngày bộ phận Một Cửa tiếp nhận hồ sơ hợp lệ."</blockquote>
    `
          }
        ];

        // Lấy danh sách bài viết từ bộ nhớ cache hoặc dữ liệu mẫu
        function getArticlesList() {
          try {
            const raw = localStorage.getItem(ARTICLES_CACHE_KEY);
            if (!raw) {
              localStorage.setItem(ARTICLES_CACHE_KEY, JSON.stringify(DEFAULT_ARTICLES));
              return [...DEFAULT_ARTICLES];
            }
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...DEFAULT_ARTICLES];
          } catch (e) {
            console.error('Lỗi đọc cache bài viết:', e);
            return [...DEFAULT_ARTICLES];
          }
        }

        // Lưu danh sách bài viết vào localStorage
        function saveArticlesList(list) {
          try {
            localStorage.setItem(ARTICLES_CACHE_KEY, JSON.stringify(list));
          } catch (e) {
            console.error('Lỗi lưu cache bài viết:', e);
          }
        }

        // Đồng bộ cơ sở dữ liệu dùng chung (Firebase Firestore)
        let isFirestoreSyncing = false;
        async function syncArticlesFromFirestore() {
          if (!firebaseDb || isFirestoreSyncing) return;
          isFirestoreSyncing = true;
          try {
            const currentRole = getCurrentUserRole();
            const isAdminUser = canManageArticles(currentRole);

            // Admin → lấy toàn bộ collection (kể cả bản nháp, bài ẩn)
            // Khách thường / chưa đăng nhập → chỉ lấy bài đã xuất bản
            const query = isAdminUser
              ? firebaseDb.collection(FIRESTORE_ARTICLES_COLLECTION)
              : firebaseDb.collection(FIRESTORE_ARTICLES_COLLECTION).where('status', '==', 'xuat_ban');

            const snapshot = await query.get();
            if (!snapshot.empty) {
              const remoteList = [];
              snapshot.forEach((doc) => {
                remoteList.push({ id: doc.id, ...doc.data() });
              });
              // Sắp xếp: Ghim lên đầu, sau đó theo ngày cập nhật mới nhất
              remoteList.sort((a, b) => {
                if (a.isPinned && !b.isPinned) return -1;
                if (!a.isPinned && b.isPinned) return 1;
                return new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt);
              });

              if (isAdminUser) {
                // Admin: lưu toàn bộ danh sách (kể cả nháp) vào localStorage
                saveArticlesList(remoteList);
              } else {
                // Khách: CHỈ cập nhật phần bài xuat_ban trong localStorage,
                // không ghi đè toàn bộ để không làm mất bản nháp đã lưu
                const existing = getArticlesList();
                const draftsAndHidden = existing.filter(
                  (a) => a.status === 'ban_nhap' || a.status === 'da_an'
                );
                const merged = [...draftsAndHidden, ...remoteList.filter(
                  (a) => !draftsAndHidden.some((d) => d.id === a.id)
                )];
                merged.sort((a, b) => {
                  if (a.isPinned && !b.isPinned) return -1;
                  if (!a.isPinned && b.isPinned) return 1;
                  return new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt);
                });
                saveArticlesList(merged);
              }

              renderAdminArticlesTable();
              renderClientNewsArticles();
            } else {
              // Firestore trống và người dùng là Admin → khởi tạo 5 bài mẫu
              if (isAdminUser) {
                const batch = firebaseDb.batch();
                DEFAULT_ARTICLES.forEach((art) => {
                  const docRef = firebaseDb.collection(FIRESTORE_ARTICLES_COLLECTION).doc(art.id);
                  batch.set(docRef, art);
                });
                await batch.commit();
                console.log('Đã khởi tạo 5 bài viết mẫu lên Firestore dùng chung.');
                // Re-sync sau khi seed xong
                isFirestoreSyncing = false;
                await syncArticlesFromFirestore();
                return;
              }
            }
          } catch (err) {
            console.warn('Đang sử dụng bộ nhớ cục bộ (Firestore có thể cần kích hoạt Security Rules hoặc cấu hình mạng):', err.message);
          } finally {
            isFirestoreSyncing = false;
          }
        }

        // Lưu một bài viết lên Firestore
        async function saveArticleToFirestore(article) {
          if (!firebaseDb) return false;
          try {
            await firebaseDb.collection(FIRESTORE_ARTICLES_COLLECTION).doc(article.id).set(article, { merge: true });
            return true;
          } catch (err) {
            console.warn('Lỗi ghi bài viết lên Firestore:', err);
            return false;
          }
        }

        // Xóa một bài viết khỏi Firestore
        async function deleteArticleFromFirestore(articleId) {
          if (!firebaseDb) return false;
          try {
            await firebaseDb.collection(FIRESTORE_ARTICLES_COLLECTION).doc(articleId).delete();
            return true;
          } catch (err) {
            console.warn('Lỗi xóa bài viết trên Firestore:', err);
            return false;
          }
        }

        // Tăng lượt xem bài viết
        function incrementArticleViewCount(articleId) {
          const list = getArticlesList();
          const idx = list.findIndex((a) => a.id === articleId);
          if (idx >= 0) {
            list[idx].views = (list[idx].views || 0) + 1;
            saveArticlesList(list);
            // Chỉ cập nhật lượt xem lên Firestore khi người dùng là Quản trị viên
            // (tránh lỗi permission-denied với Security Rules)
            // Khách thường vẫn thấy lượt xem cập nhật trên trình duyệt qua localStorage
            const currentRole = getCurrentUserRole();
            if (firebaseDb && canManageArticles(currentRole)) {
              try {
                firebaseDb.collection(FIRESTORE_ARTICLES_COLLECTION).doc(articleId).update({
                  views: firebase.firestore.FieldValue.increment(1)
                }).catch(() => { });
              } catch (e) { }
            }
          }
        }

        /* =========================================================
           CMS ADMIN INTERFACE LOGIC
        ========================================================= */

        // Hiển thị bảng danh sách bài viết trong khu vực Quản trị viên
        function renderAdminArticlesTable() {
          if (!adminArticlesTbody) return;
          const articles = getArticlesList();
          const searchKeyword = normalizeText(adminArticleSearch ? adminArticleSearch.value : '');
          const filterCat = adminArticleFilterCat ? adminArticleFilterCat.value : 'all';
          const filterStatus = adminArticleFilterStatus ? adminArticleFilterStatus.value : 'all';

          let totalCount = articles.length;
          let publishedCount = 0;
          let draftCount = 0;
          let hiddenCount = 0;
          let pinnedCount = 0;

          articles.forEach((art) => {
            if (art.status === 'xuat_ban') publishedCount++;
            else if (art.status === 'ban_nhap') draftCount++;
            else if (art.status === 'da_an') hiddenCount++;
            if (art.isPinned) pinnedCount++;
          });

          if (cmsStatTotal) cmsStatTotal.textContent = totalCount;
          if (cmsStatPublished) cmsStatPublished.textContent = publishedCount;
          if (cmsStatDraft) cmsStatDraft.textContent = draftCount;
          if (cmsStatHidden) cmsStatHidden.textContent = hiddenCount;
          if (cmsStatPinned) cmsStatPinned.textContent = pinnedCount;
          if (adminArticlesTabCount) adminArticlesTabCount.textContent = totalCount;

          // Lọc bài viết
          const filtered = articles.filter((art) => {
            if (filterCat !== 'all' && art.category !== filterCat) return false;
            if (filterStatus !== 'all' && art.status !== filterStatus) return false;
            if (searchKeyword) {
              const matchTitle = normalizeText(art.title).includes(searchKeyword);
              const matchSource = normalizeText(art.sourceName || '').includes(searchKeyword);
              const matchAuthor = normalizeText(art.author || '').includes(searchKeyword);
              const matchSummary = normalizeText(art.summary || '').includes(searchKeyword);
              if (!matchTitle && !matchSource && !matchAuthor && !matchSummary) return false;
            }
            return true;
          });

          if (filtered.length === 0) {
            adminArticlesTbody.innerHTML = `
      <tr>
        <td colspan="7" class="py-8 text-center text-slate-400">
          <p class="text-sm">Không tìm thấy bài viết nào phù hợp với bộ lọc.</p>
        </td>
      </tr>
    `;
            return;
          }

          adminArticlesTbody.innerHTML = filtered.map((art) => {
            const cat = ARTICLE_CATEGORIES[art.category] || { label: 'BĐS', badgeClass: 'bg-slate-700 text-slate-300' };
            let statusBadge = '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Xuất bản</span>';
            if (art.status === 'ban_nhap') {
              statusBadge = '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">Bản nháp</span>';
            } else if (art.status === 'da_an') {
              statusBadge = '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-700/60 text-slate-400 border border-slate-600">Đã ẩn</span>';
            }

            const pinIcon = art.isPinned
              ? '<span class="text-gold-400 font-bold" title="Bài viết được ghim">★ Có</span>'
              : '<span class="text-slate-500 font-medium">✕ Không</span>';

            const formattedDate = art.updatedAt
              ? new Date(art.updatedAt).toLocaleDateString('vi-VN')
              : (art.createdAt ? new Date(art.createdAt).toLocaleDateString('vi-VN') : 'Mới');

            return `
      <tr class="hover:bg-navy-800/40 transition-colors">
        <td class="py-3 px-3">
          <div class="flex items-center gap-3">
            <div class="w-12 h-10 rounded-lg overflow-hidden shrink-0 bg-navy-950 border border-navy-border">
              <img src="${art.coverImage || 'logo.jpg'}" alt="" class="w-full h-full object-cover" onerror="this.src='logo.jpg'" />
            </div>
            <div class="min-w-0 max-w-[280px]">
              <div class="font-bold text-white text-xs sm:text-sm truncate hover:text-gold-300 cursor-pointer" onclick="openArticleDetail('${art.id}')" title="${art.title}">
                ${art.title}
              </div>
              <div class="text-[11px] text-slate-400 truncate">
                Nguồn: <span class="text-blue-300">${art.sourceName || 'Chính thống'}</span> • Tác giả: ${art.author || 'Vạn Tam An'}
              </div>
            </div>
          </div>
        </td>
        <td class="py-3 px-3 whitespace-nowrap">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${cat.badgeClass}">
            ${cat.label}
          </span>
        </td>
        <td class="py-3 px-3 text-center whitespace-nowrap">
          ${statusBadge}
        </td>
        <td class="py-3 px-3 text-center whitespace-nowrap">
          <button type="button" class="btn-toggle-pin cursor-pointer hover:scale-110 transition-transform" data-id="${art.id}" title="Bấm để bật/tắt ghim">
            ${pinIcon}
          </button>
        </td>
        <td class="py-3 px-3 text-center font-medium text-slate-300 whitespace-nowrap">
          ${art.views || 0}
        </td>
        <td class="py-3 px-3 text-xs text-slate-400 whitespace-nowrap">
          ${formattedDate}
        </td>
        <td class="py-3 px-3 text-right whitespace-nowrap">
          <div class="flex items-center justify-end gap-1.5">
            <button type="button" class="btn-edit-article p-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-blue-400 border border-navy-border transition-colors cursor-pointer" data-id="${art.id}" title="Chỉnh sửa bài viết">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button type="button" class="btn-toggle-status p-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-gold-300 border border-navy-border transition-colors cursor-pointer" data-id="${art.id}" title="${art.status === 'xuat_ban' ? 'Ẩn bài viết' : 'Xuất bản bài viết'}">
              ${art.status === 'xuat_ban'
                ? '<svg class="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'
                : '<svg class="w-3.5 h-3.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>'
              }
            </button>
            <button type="button" class="btn-preview-article p-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-teal-300 border border-navy-border transition-colors cursor-pointer" data-id="${art.id}" title="Xem trước bài viết">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </button>
            <button type="button" class="btn-delete-article p-1.5 rounded-lg bg-navy-800 hover:bg-rose-950/60 text-rose-400 border border-navy-border hover:border-rose-500/50 transition-colors cursor-pointer" data-id="${art.id}" title="Xóa bài viết">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
          }).join('');

          // Gắn sự kiện các nút hành động trong bảng CMS
          adminArticlesTbody.querySelectorAll('.btn-edit-article').forEach((btn) => {
            btn.addEventListener('click', () => openArticleEditor(btn.getAttribute('data-id')));
          });

          adminArticlesTbody.querySelectorAll('.btn-preview-article').forEach((btn) => {
            btn.addEventListener('click', () => openArticleDetail(btn.getAttribute('data-id')));
          });

          adminArticlesTbody.querySelectorAll('.btn-toggle-pin').forEach((btn) => {
            btn.addEventListener('click', () => toggleArticlePin(btn.getAttribute('data-id')));
          });

          adminArticlesTbody.querySelectorAll('.btn-toggle-status').forEach((btn) => {
            btn.addEventListener('click', () => toggleArticleStatus(btn.getAttribute('data-id')));
          });

          adminArticlesTbody.querySelectorAll('.btn-delete-article').forEach((btn) => {
            btn.addEventListener('click', () => deleteArticle(btn.getAttribute('data-id')));
          });
        }

        // Lọc trong bảng CMS
        if (adminArticleSearch) adminArticleSearch.addEventListener('input', renderAdminArticlesTable);
        if (adminArticleFilterCat) adminArticleFilterCat.addEventListener('change', renderAdminArticlesTable);
        if (adminArticleFilterStatus) adminArticleFilterStatus.addEventListener('change', renderAdminArticlesTable);
        if (btnCreateArticle) btnCreateArticle.addEventListener('click', () => openArticleEditor(null));
        if (btnAdminAddArticleTop) btnAdminAddArticleTop.addEventListener('click', () => openArticleEditor(null));

        // Mở modal soạn thảo bài viết
        function openArticleEditor(articleId = null) {
          const currentRole = getCurrentUserRole();
          if (!canManageArticles(currentRole)) {
            showNotification('Quyền hạn bị từ chối: Chỉ Quản trị viên mới có quyền sử dụng Trình soạn thảo CMS!', 'error');
            return;
          }

          if (articleEditorForm) articleEditorForm.reset();
          if (editorWysiwyg) editorWysiwyg.innerHTML = '';
          if (editorCoverPreview) editorCoverPreview.innerHTML = '<span>Chưa có ảnh</span>';

          if (articleId) {
            const list = getArticlesList();
            const art = list.find((a) => a.id === articleId);
            if (art) {
              if (editorArticleId) editorArticleId.value = art.id;
              if (editorTitle) editorTitle.value = art.title || '';
              if (editorCategory) editorCategory.value = art.category || 'phap-ly';
              if (editorSourceName) editorSourceName.value = art.sourceName || '';
              if (editorSourceUrl) editorSourceUrl.value = art.sourceUrl || '';
              if (editorIsPinned) editorIsPinned.checked = Boolean(art.isPinned);
              if (editorCoverUrl) {
                editorCoverUrl.value = art.coverImage || '';
                updateCoverPreview(art.coverImage);
              }
              if (editorSummary) editorSummary.value = art.summary || '';
              if (editorWysiwyg) editorWysiwyg.innerHTML = art.content || '';
              if (editorStatusBadge) {
                editorStatusBadge.textContent = art.status === 'xuat_ban' ? 'Đang xuất bản' : (art.status === 'ban_nhap' ? 'Bản nháp' : 'Đã ẩn');
                editorStatusBadge.className = art.status === 'xuat_ban'
                  ? 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40';
              }
            }
          } else {
            if (editorArticleId) editorArticleId.value = '';
            if (editorStatusBadge) {
              editorStatusBadge.textContent = 'Soạn bài mới';
              editorStatusBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40';
            }
          }

          if (articleEditorModal) {
            articleEditorModal.classList.remove('hidden');
            articleEditorModal.classList.add('flex');
            document.body.classList.add('overflow-hidden');
          }
        }

        // Đóng modal soạn thảo
        function closeArticleEditor() {
          if (articleEditorModal) {
            articleEditorModal.classList.add('hidden');
            articleEditorModal.classList.remove('flex');
            if (!adminModal || adminModal.classList.contains('hidden')) {
              document.body.classList.remove('overflow-hidden');
            }
          }
        }

        if (editorModalCloseBtn) editorModalCloseBtn.addEventListener('click', closeArticleEditor);
        if (articleEditorBackdrop) articleEditorBackdrop.addEventListener('click', closeArticleEditor);

        // Xem trước ảnh cover khi nhập URL
        function updateCoverPreview(url) {
          if (!editorCoverPreview) return;
          if (url && url.startsWith('http')) {
            editorCoverPreview.innerHTML = `<img src="${url}" class="w-full h-full object-cover" onerror="this.parentElement.innerHTML='<span class=\\'text-rose-400\\'>Ảnh lỗi</span>'" />`;
          } else {
            editorCoverPreview.innerHTML = '<span>Chưa có ảnh</span>';
          }
        }

        if (editorCoverUrl) {
          editorCoverUrl.addEventListener('input', (e) => updateCoverPreview(e.target.value.trim()));
        }

        // Trình soạn thảo trực quan (WYSIWYG Toolbar Commands)
        document.querySelectorAll('.wysiwyg-toolbar button[data-cmd]').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            const cmd = btn.getAttribute('data-cmd');
            const val = btn.getAttribute('data-val') || null;
            document.execCommand(cmd, false, val);
            if (editorWysiwyg) editorWysiwyg.focus();
          });
        });

        // Chèn liên kết Link
        const btnWysiwygLink = document.getElementById('btn-wysiwyg-link');
        if (btnWysiwygLink) {
          btnWysiwygLink.addEventListener('click', (e) => {
            e.preventDefault();
            const url = prompt('Nhập đường dẫn liên kết website (URL):', 'https://');
            if (url && url.trim()) {
              document.execCommand('createLink', false, url.trim());
            }
          });
        }

        // Chèn hình ảnh vào nội dung
        const btnWysiwygImage = document.getElementById('btn-wysiwyg-image');
        if (btnWysiwygImage) {
          btnWysiwygImage.addEventListener('click', (e) => {
            e.preventDefault();
            const url = prompt('Nhập đường dẫn hình ảnh (URL):', 'https://images.unsplash.com/...');
            if (url && url.trim()) {
              const caption = prompt('Nhập chú thích cho hình ảnh (tùy chọn):', '') || '';
              const imgHtml = `
        <figure class="my-4 text-center">
          <img src="${url.trim()}" alt="${caption}" class="max-w-full rounded-xl mx-auto shadow-md" />
          ${caption ? `<figcaption class="text-xs text-slate-400 mt-1.5 italic">${caption}</figcaption>` : ''}
        </figure>
      `;
              document.execCommand('insertHTML', false, imgHtml);
            }
          });
        }

        // Chèn video YouTube responsive
        const btnWysiwygVideo = document.getElementById('btn-wysiwyg-video');
        if (btnWysiwygVideo) {
          btnWysiwygVideo.addEventListener('click', (e) => {
            e.preventDefault();
            const inputUrl = prompt('Nhập liên kết video YouTube (VD: https://www.youtube.com/watch?v=... hoặc https://youtu.be/...):', '');
            if (inputUrl && inputUrl.trim()) {
              let videoId = '';
              const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
              const match = inputUrl.trim().match(regExp);
              if (match && match[2].length === 11) {
                videoId = match[2];
              }
              if (videoId) {
                const videoHtml = `
          <div class="video-responsive my-4">
            <iframe src="https://www.youtube.com/embed/${videoId}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
        `;
                document.execCommand('insertHTML', false, videoHtml);
                showNotification('Đã nhúng video YouTube thành công!', 'success');
              } else {
                showNotification('Đường dẫn YouTube không đúng định dạng!', 'warning');
              }
            }
          });
        }

        // Lưu bài viết (Bản nháp hoặc Xuất bản)
        async function handleSaveArticle(targetStatus = 'xuat_ban') {
          const currentRole = getCurrentUserRole();
          if (!canManageArticles(currentRole)) {
            showNotification('Quyền hạn bị từ chối: Bạn không có quyền đăng hoặc sửa bài viết!', 'error');
            return;
          }

          const title = editorTitle ? editorTitle.value.trim() : '';
          const category = editorCategory ? editorCategory.value : 'phap-ly';
          const sourceName = editorSourceName ? editorSourceName.value.trim() : 'Ban Quản Trị Vạn Tam An';
          const sourceUrl = editorSourceUrl ? editorSourceUrl.value.trim() : 'https://vantaman.vn';
          const isPinned = editorIsPinned ? editorIsPinned.checked : false;
          const coverUrl = editorCoverUrl ? editorCoverUrl.value.trim() : '';
          const summary = editorSummary ? editorSummary.value.trim() : '';
          const content = editorWysiwyg ? editorWysiwyg.innerHTML.trim() : '';

          if (!title) {
            showNotification('Vui lòng nhập tiêu đề bài viết (*)', 'warning');
            if (editorTitle) editorTitle.focus();
            return;
          }

          if (targetStatus === 'xuat_ban' && (!content || content === '<br>')) {
            showNotification('Vui lòng nhập nội dung chi tiết bài viết trước khi xuất bản (*)', 'warning');
            if (editorWysiwyg) editorWysiwyg.focus();
            return;
          }

          const existingId = editorArticleId ? editorArticleId.value.trim() : '';
          const articleId = existingId || ('art_' + Date.now());
          const now = new Date().toISOString();

          // Tính thời gian đọc ước tính
          const plainText = content.replace(/<[^>]+>/g, ' ');
          const wordCount = plainText.trim().split(/\s+/).filter(Boolean).length;
          const readTime = Math.max(1, Math.ceil(wordCount / 180)) + ' phút đọc';

          // Tạo slug chuẩn SEO
          const slug = normalizeText(title).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

          const articleData = {
            id: articleId,
            title: title,
            slug: slug,
            category: category,
            sourceName: sourceName || 'Ban Quản Trị Vạn Tam An',
            sourceUrl: sourceUrl || 'https://vantaman.vn',
            isPinned: isPinned,
            coverImage: coverUrl || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
            summary: summary || (plainText.slice(0, 160) + '...'),
            content: content,
            status: targetStatus,
            author: currentUserProfile ? currentUserProfile.name : 'Ban Quản Trị Vạn Tam An',
            authorEmail: currentFirebaseUser ? currentFirebaseUser.email : 'trumbds102@gmail.com',
            views: 0,
            readTime: readTime,
            updatedAt: now
          };

          const list = getArticlesList();
          const idx = list.findIndex((a) => a.id === articleId);
          if (idx >= 0) {
            articleData.createdAt = list[idx].createdAt || now;
            articleData.views = list[idx].views || 0;
            list[idx] = articleData;
          } else {
            articleData.createdAt = now;
            list.unshift(articleData);
          }

          saveArticlesList(list);
          renderAdminArticlesTable();
          renderClientNewsArticles();

          // Lưu lên Firestore dùng chung
          const cloudSuccess = await saveArticleToFirestore(articleData);

          const statusLabel = targetStatus === 'xuat_ban' ? 'Xuất bản thành công!' : 'Đã lưu bản nháp!';
          const cloudMsg = cloudSuccess ? ' (Đã đồng bộ lên cơ sở dữ liệu đám mây Firestore)' : ' (Đã lưu vào bộ nhớ)';
          showNotification(statusLabel + cloudMsg, 'success');

          closeArticleEditor();
        }

        if (btnEditorDraft) {
          btnEditorDraft.addEventListener('click', () => handleSaveArticle('ban_nhap'));
        }

        if (btnEditorPublish) {
          btnEditorPublish.addEventListener('click', () => handleSaveArticle('xuat_ban'));
        }

        if (btnEditorPreview) {
          btnEditorPreview.addEventListener('click', () => {
            const title = editorTitle ? editorTitle.value.trim() : 'Xem trước bài viết';
            const content = editorWysiwyg ? editorWysiwyg.innerHTML.trim() : '<p>Chưa có nội dung</p>';
            const category = editorCategory ? editorCategory.value : 'phap-ly';
            const sourceName = editorSourceName ? editorSourceName.value.trim() : 'Vạn Tam An';
            const sourceUrl = editorSourceUrl ? editorSourceUrl.value.trim() : '#';
            const isPinned = editorIsPinned ? editorIsPinned.checked : false;
            const coverUrl = editorCoverUrl ? editorCoverUrl.value.trim() : '';
            const summary = editorSummary ? editorSummary.value.trim() : '';

            const previewArticle = {
              id: 'preview_temp',
              title: title || 'Tiêu đề bài viết xem trước',
              category: category,
              sourceName: sourceName,
              sourceUrl: sourceUrl,
              isPinned: isPinned,
              coverImage: coverUrl || 'logo.jpg',
              summary: summary,
              content: content,
              author: currentUserProfile ? currentUserProfile.name : 'Ban Quản Trị Vạn Tam An',
              views: 0,
              readTime: 'Xem trước',
              updatedAt: new Date().toISOString()
            };
            displayArticleDetail(previewArticle);
          });
        }

        // Bật/Tắt Ghim bài viết
        async function toggleArticlePin(articleId) {
          const currentRole = getCurrentUserRole();
          if (!canManageArticles(currentRole)) {
            showNotification('Quyền hạn bị từ chối: Chỉ Quản trị viên mới được ghim bài viết!', 'error');
            return;
          }

          const list = getArticlesList();
          const idx = list.findIndex((a) => a.id === articleId);
          if (idx >= 0) {
            list[idx].isPinned = !list[idx].isPinned;
            list[idx].updatedAt = new Date().toISOString();
            saveArticlesList(list);
            renderAdminArticlesTable();
            renderClientNewsArticles();
            await saveArticleToFirestore(list[idx]);
            showNotification(list[idx].isPinned ? 'Đã ghim bài viết lên vị trí đầu trang!' : 'Đã bỏ ghim bài viết.', 'info');
          }
        }

        // Bật/Tắt Xuất bản / Ẩn bài viết
        async function toggleArticleStatus(articleId) {
          const currentRole = getCurrentUserRole();
          if (!canManageArticles(currentRole)) {
            showNotification('Quyền hạn bị từ chối: Chỉ Quản trị viên mới được ẩn/hiện bài viết!', 'error');
            return;
          }

          const list = getArticlesList();
          const idx = list.findIndex((a) => a.id === articleId);
          if (idx >= 0) {
            const newStatus = list[idx].status === 'xuat_ban' ? 'da_an' : 'xuat_ban';
            list[idx].status = newStatus;
            list[idx].updatedAt = new Date().toISOString();
            saveArticlesList(list);
            renderAdminArticlesTable();
            renderClientNewsArticles();
            await saveArticleToFirestore(list[idx]);
            showNotification(newStatus === 'xuat_ban' ? 'Đã xuất bản bài viết công khai!' : 'Đã ẩn bài viết khỏi trang chủ.', 'info');
          }
        }

        // Xóa bài viết
        async function deleteArticle(articleId) {
          const currentRole = getCurrentUserRole();
          if (!canManageArticles(currentRole)) {
            showNotification('Quyền hạn bị từ chối: Chỉ Quản trị viên mới được xóa bài viết!', 'error');
            return;
          }

          const list = getArticlesList();
          const target = list.find((a) => a.id === articleId);
          if (!target) return;

          if (confirm(`Bạn có chắc chắn muốn xóa bài viết "${target.title}" không? Thao tác này không thể hoàn tác.`)) {
            const updatedList = list.filter((a) => a.id !== articleId);
            saveArticlesList(updatedList);
            renderAdminArticlesTable();
            renderClientNewsArticles();
            await deleteArticleFromFirestore(articleId);
            showNotification('Đã xóa bài viết thành công!', 'info');
          }
        }

        /* =========================================================
           CLIENT NEWS SECTION LOGIC (#tin-tuc)
        ========================================================= */
        let newsActiveCategory = 'all';
        let newsSearchQuery = '';
        let newsCurrentPage = 1;
        const NEWS_ITEMS_PER_PAGE = 6;

        // Hiển thị danh sách bài viết ngoài trang chủ
        function renderClientNewsArticles() {
          if (!newsArticlesGrid) return;
          const articles = getArticlesList();

          // Khách hàng và người dùng chỉ xem được bài đã xuất bản
          const currentRole = getCurrentUserRole();
          const isAdmin = canManageArticles(currentRole);

          let visibleList = articles.filter((art) => {
            if (isAdmin) return art.status !== 'da_an'; // Quản trị viên xem được cả bản nháp
            return art.status === 'xuat_ban';
          });

          // Lọc theo danh mục
          if (newsActiveCategory !== 'all') {
            visibleList = visibleList.filter((art) => art.category === newsActiveCategory);
          }

          // Lọc theo từ khóa tìm kiếm
          if (newsSearchQuery) {
            const query = normalizeText(newsSearchQuery);
            visibleList = visibleList.filter((art) => {
              const matchTitle = normalizeText(art.title).includes(query);
              const matchSummary = normalizeText(art.summary || '').includes(query);
              const matchContent = normalizeText(art.content || '').includes(query);
              return matchTitle || matchSummary || matchContent;
            });
          }

          // Sắp xếp: Bài Ghim lên đầu, sau đó theo ngày mới nhất
          visibleList.sort((a, b) => {
            if (a.isPinned && !b.isPinned) return -1;
            if (!a.isPinned && b.isPinned) return 1;
            return new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt);
          });

          if (newsCountDisplay) {
            newsCountDisplay.textContent = visibleList.length;
          }

          if (visibleList.length === 0) {
            newsArticlesGrid.innerHTML = '';
            if (newsEmptyState) newsEmptyState.classList.remove('hidden');
            if (newsPagination) newsPagination.innerHTML = '';
            return;
          }

          if (newsEmptyState) newsEmptyState.classList.add('hidden');

          // Phân trang
          const totalPages = Math.ceil(visibleList.length / NEWS_ITEMS_PER_PAGE);
          if (newsCurrentPage > totalPages) newsCurrentPage = 1;
          const startIndex = (newsCurrentPage - 1) * NEWS_ITEMS_PER_PAGE;
          const pageItems = visibleList.slice(startIndex, startIndex + NEWS_ITEMS_PER_PAGE);

          newsArticlesGrid.innerHTML = pageItems.map((art) => {
            const cat = ARTICLE_CATEGORIES[art.category] || { label: 'BĐS', clientBadgeClass: 'bg-slate-100 text-slate-800' };
            const dateStr = art.updatedAt
              ? new Date(art.updatedAt).toLocaleDateString('vi-VN')
              : (art.createdAt ? new Date(art.createdAt).toLocaleDateString('vi-VN') : 'Mới cập nhật');

            return `
      <article class="news-card group rounded-2xl overflow-hidden bg-ivory border border-navy-border/20 hover:border-gold-500/60 hover:shadow-luxury transition-all duration-300 flex flex-col cursor-pointer" onclick="openArticleDetail('${art.id}')">
        <div class="aspect-[16/10] overflow-hidden relative bg-navy-950">
          <img
            src="${art.coverImage || 'logo.jpg'}"
            alt="${art.title}"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onerror="this.src='logo.jpg'"
          />
          <div class="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border shadow-sm ${cat.clientBadgeClass}">
              ${cat.label}
            </span>
            ${art.isPinned ? `
              <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-600 text-white shadow-sm flex items-center gap-1">
                <svg class="w-2.5 h-2.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                Ghim
              </span>
            ` : ''}
            ${art.status === 'ban_nhap' ? `
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-navy-950">
                Bản nháp
              </span>
            ` : ''}
          </div>
        </div>
        <div class="p-6 flex-1 flex flex-col">
          <div class="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <span>${dateStr}</span>
            <span>•</span>
            <span>${art.readTime || '5 phút đọc'}</span>
            <span>•</span>
            <span>${art.views || 0} lượt xem</span>
          </div>
          <h3 class="font-bold text-lg text-navy-900 group-hover:text-gold-600 transition-colors mb-2 line-clamp-2 leading-snug">
            ${art.title}
          </h3>
          <p class="text-sm text-slate-600 leading-relaxed flex-1 line-clamp-3 mb-4">
            ${art.summary || 'Thông tin chi tiết về thị trường, pháp lý và hạ tầng quy hoạch bất động sản tại TP. Cao Lãnh, Đồng Tháp.'}
          </p>
          <div class="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs">
            <span class="text-slate-500 font-medium truncate max-w-[170px]">
              Nguồn: <strong class="text-navy-900">${art.sourceName || 'Chính thống'}</strong>
            </span>
            <span class="text-gold-600 font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
              Đọc tiếp &rarr;
            </span>
          </div>
        </div>
      </article>
    `;
          }).join('');

          // Render phân trang
          if (newsPagination) {
            if (totalPages <= 1) {
              newsPagination.innerHTML = '';
              return;
            }
            let pagHtml = `
      <button type="button" class="px-3.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors ${newsCurrentPage === 1 ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}" ${newsCurrentPage === 1 ? 'disabled' : ''} onclick="goToNewsPage(${newsCurrentPage - 1})">
        &larr; Trước
      </button>
    `;
            for (let p = 1; p <= totalPages; p++) {
              pagHtml += `
        <button type="button" class="w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer ${p === newsCurrentPage ? 'bg-navy-900 text-gold-300 shadow-sm' : 'border border-slate-300 text-slate-600 hover:bg-slate-100'}" onclick="goToNewsPage(${p})">
          ${p}
        </button>
      `;
            }
            pagHtml += `
      <button type="button" class="px-3.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors ${newsCurrentPage === totalPages ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}" ${newsCurrentPage === totalPages ? 'disabled' : ''} onclick="goToNewsPage(${newsCurrentPage + 1})">
        Sau &rarr;
      </button>
    `;
            newsPagination.innerHTML = pagHtml;
          }
        }

        // Chuyển trang tin tức
        window.goToNewsPage = function (page) {
          newsCurrentPage = page;
          renderClientNewsArticles();
          const newsSec = document.getElementById('tin-tuc');
          if (newsSec) {
            newsSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        };

        // Lắng nghe sự kiện click các nút lọc danh mục Tin tức
        if (newsCatPills) {
          newsCatPills.forEach((pill) => {
            pill.addEventListener('click', () => {
              newsCatPills.forEach((p) => p.classList.remove('active-news-pill'));
              pill.classList.add('active-news-pill');
              newsActiveCategory = pill.getAttribute('data-cat') || 'all';
              newsCurrentPage = 1;
              renderClientNewsArticles();
            });
          });
        }

        // Lắng nghe tìm kiếm từ khóa bài viết
        if (newsSearchInput) {
          newsSearchInput.addEventListener('input', (e) => {
            newsSearchQuery = e.target.value.trim();
            newsCurrentPage = 1;
            renderClientNewsArticles();
          });
        }

        // Nút reset bộ lọc tin tức
        if (newsResetFilterBtn) {
          newsResetFilterBtn.addEventListener('click', () => {
            newsActiveCategory = 'all';
            newsSearchQuery = '';
            if (newsSearchInput) newsSearchInput.value = '';
            if (newsCatPills) {
              newsCatPills.forEach((p) => {
                if (p.getAttribute('data-cat') === 'all') p.classList.add('active-news-pill');
                else p.classList.remove('active-news-pill');
              });
            }
            newsCurrentPage = 1;
            renderClientNewsArticles();
          });
        }

        /* =========================================================
           ARTICLE DETAIL MODAL VIEW LOGIC
        ========================================================= */

        // Hiển thị nội dung chi tiết bài viết
        function displayArticleDetail(art) {
          if (!art) return;
          const cat = ARTICLE_CATEGORIES[art.category] || { label: 'BĐS', badgeClass: 'bg-gold-500/20 text-gold-300' };

          if (detailCategoryBadge) {
            detailCategoryBadge.textContent = cat.label;
            detailCategoryBadge.className = `px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${cat.badgeClass}`;
          }

          if (detailPinnedBadge) {
            if (art.isPinned) detailPinnedBadge.classList.remove('hidden');
            else detailPinnedBadge.classList.add('hidden');
          }

          if (detailArticleTitle) detailArticleTitle.textContent = art.title;
          if (detailArticleAuthor) detailArticleAuthor.textContent = art.author || 'BĐS Vạn Tam An';

          const dateStr = art.updatedAt
            ? new Date(art.updatedAt).toLocaleDateString('vi-VN')
            : (art.createdAt ? new Date(art.createdAt).toLocaleDateString('vi-VN') : '2026');
          if (detailArticleDate) detailArticleDate.textContent = dateStr;

          if (detailReadTime) detailReadTime.textContent = art.readTime || '5 phút đọc';
          if (detailViewsCount) detailViewsCount.textContent = art.views || 0;

          if (detailSourceName) detailSourceName.textContent = art.sourceName || 'Chính thống';
          if (detailSourceLink) {
            if (art.sourceUrl && art.sourceUrl !== '#') {
              detailSourceLink.href = art.sourceUrl;
              detailSourceLink.classList.remove('hidden');
            } else {
              detailSourceLink.classList.add('hidden');
            }
          }

          if (detailCoverImg) {
            detailCoverImg.src = art.coverImage || 'logo.jpg';
            detailCoverImg.alt = art.title;
          }

          if (detailArticleSummary) {
            if (art.summary) {
              detailArticleSummary.textContent = art.summary;
              detailArticleSummary.classList.remove('hidden');
            } else {
              detailArticleSummary.classList.add('hidden');
            }
          }

          if (detailArticleBody) {
            detailArticleBody.innerHTML = art.content || '<p>Nội dung đang được cập nhật.</p>';
          }

          // Hiển thị 3 bài viết liên quan cùng chuyên mục
          if (detailRelatedGrid) {
            const list = getArticlesList();
            const related = list
              .filter((a) => a.id !== art.id && a.category === art.category && a.status === 'xuat_ban')
              .slice(0, 3);

            if (related.length > 0) {
              detailRelatedGrid.innerHTML = related.map((r) => `
        <div class="rounded-xl overflow-hidden bg-navy-900 border border-navy-border hover:border-gold-500/50 p-3 transition-colors cursor-pointer" onclick="openArticleDetail('${r.id}')">
          <div class="aspect-[16/10] rounded-lg overflow-hidden mb-2 bg-navy-950">
            <img src="${r.coverImage || 'logo.jpg'}" alt="" class="w-full h-full object-cover" onerror="this.src='logo.jpg'" />
          </div>
          <h5 class="text-xs font-bold text-white line-clamp-2 hover:text-gold-300 transition-colors">
            ${r.title}
          </h5>
          <span class="text-[10px] text-slate-400 mt-1 block">
            ${r.readTime || '5 phút đọc'}
          </span>
        </div>
      `).join('');
            } else {
              detailRelatedGrid.innerHTML = '<p class="text-xs text-slate-500 col-span-3">Chưa có bài viết liên quan khác trong chuyên mục này.</p>';
            }
          }

          // Nút sao chép liên kết
          if (btnShareCopy) {
            btnShareCopy.onclick = () => {
              const shareUrl = window.location.origin + window.location.pathname + '#bai-viet-' + (art.slug || art.id);
              navigator.clipboard.writeText(shareUrl).then(() => {
                showNotification('Đã sao chép liên kết bài viết vào bộ nhớ tạm!', 'success');
              }).catch(() => {
                showNotification('Vui lòng copy thủ công URL trình duyệt.', 'info');
              });
            };
          }

          if (articleDetailModal) {
            articleDetailModal.classList.remove('hidden');
            articleDetailModal.classList.add('flex');
            document.body.classList.add('overflow-hidden');
          }
        }

        // Mở bài viết chi tiết theo ID
        window.openArticleDetail = function (articleId) {
          const list = getArticlesList();
          const art = list.find((a) => a.id === articleId);
          if (!art) return;
          incrementArticleViewCount(articleId);
          displayArticleDetail(art);
        };

        // Đóng modal chi tiết bài viết
        function closeArticleDetail() {
          if (articleDetailModal) {
            articleDetailModal.classList.add('hidden');
            articleDetailModal.classList.remove('flex');
            if (!adminModal || adminModal.classList.contains('hidden')) {
              document.body.classList.remove('overflow-hidden');
            }
          }
        }

        if (articleDetailCloseBtn) articleDetailCloseBtn.addEventListener('click', closeArticleDetail);
        if (articleDetailBackdrop) articleDetailBackdrop.addEventListener('click', closeArticleDetail);
        if (detailBtnBack) detailBtnBack.addEventListener('click', (e) => {
          e.preventDefault();
          closeArticleDetail();
          const newsSec = document.getElementById('tin-tuc');
          if (newsSec) newsSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        // Khởi tạo CMS & Tải dữ liệu ban đầu
        // Render từ localStorage trước để giao diện hiển thị ngay lập tức,
        // Firestore sync sẽ được gọi SAU khi onAuthStateChanged xác nhận vai trò.
        function initArticlesCMS() {
          renderAdminArticlesTable();
          renderClientNewsArticles();
          // KHÔNG gọi syncArticlesFromFirestore() ở đây — Auth chưa sẵn sàng,
          // currentUserProfile = null → sẽ bị hiểu là khách, chỉ load bài xuat_ban.
        }

        initArticlesCMS();

        // Listen to Firebase Auth State Changes (persist session across F5)
        // syncArticlesFromFirestore() chỉ được gọi TẠI ĐÂY — sau khi Auth xác nhận UID & role.
        if (firebaseAuth) {
          firebaseAuth.onAuthStateChanged((user) => {
            if (isRegisteringProfile) return;
            if (user) {
              currentFirebaseUser = user;
              let profile = findMemberByEmail(user.email);
              if (!profile) {
                profile = syncMemberSession(user.email, {
                  name: user.displayName || user.email.split('@')[0],
                  isOnline: true
                });
              } else {
                profile = syncMemberSession(user.email, { isOnline: true });
              }
              currentUserProfile = profile;
              const displayName = profile.name || user.displayName || (user.email ? user.email.split('@')[0] : 'Khách hàng');
              updateHeaderAuthUI(displayName, profile);
              // ✅ Sync Firestore SAU KHI có đủ thông tin Auth & role
              // Admin (UID khớp) sẽ nhận toàn bộ collection kể cả bản nháp & thông tin chủ đất
              syncArticlesFromFirestore();
              syncPropertiesFromFirestore();
              applyFilters();
            } else {
              currentFirebaseUser = null;
              currentUserProfile = null;
              clearPropertyOwnersCache();
              updateHeaderAuthUI(null, null);
              // Khách chưa đăng nhập: sync chỉ bài đã xuất bản & BĐS công khai
              syncArticlesFromFirestore();
              syncPropertiesFromFirestore();
              applyFilters();
            }
          });
        }

        // Initial render
        applyFilters();
