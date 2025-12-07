

// --- TYPES ---

export type ServiceType = 
  | "GAME_TOPUP" | "GAME_ITEM" | "GAME_SERVICE" | "GAME_ACCOUNT" 
  | "GAME_CARD" | "TELCO_CARD" | "GIFT_CARD" | "SOFTWARE_KEY" | "SUBSCRIPTION";

export type OrderStatus = 
  | "CREATED" | "PAID" | "PROCESSING" | "SUCCESS" 
  | "FAILED" | "PARTIAL_SUCCESS" | "REFUNDED" | "DISPUTED";

export interface Publisher {
  id: string;
  name: string;
  code: string;
  logoIcon: "Zap" | "Sword" | "Ticket" | "Smartphone" | "Gamepad2";
  country: string;
  status: "ACTIVE" | "HIDDEN";
  serviceCount: number;
}

export interface MasterProduct {
  id: string;
  name: string;
  code: string;
  serviceType: ServiceType;
  publisherId: string;
  deliveryMode: "AUTO" | "SEMI_AUTO" | "MANUAL";
  inputFields: string[];
  tags: string[];
  status: "ACTIVE" | "MAINTENANCE" | "HIDDEN";
}

export interface ProductPackage {
  id: string;
  productId: string;
  name: string;
  code: string;
  baseCost: number;
  floorPrice: number;
  listPrice: number;
  status: "ACTIVE" | "INACTIVE";
}

export interface InventoryItem {
  id: string;
  packageId: string;
  packageName: string;
  serviceType: ServiceType;
  game: string; // for filtering (e.g., "Valorant", "Netflix")
  serial?: string;
  pin?: string; // Additional field for cards
  username?: string; // For accounts
  password?: string; // For accounts
  expiryDate?: string;
  importDate: string;
  status: "AVAILABLE" | "SOLD" | "EXPIRED" | "LOCKED";
  provider: string;
}

export interface Provider {
  id: string;
  name: string;
  type: "API" | "MANUAL";
  balance: number;
  currency: string;
  status: "CONNECTED" | "DISCONNECTED" | "UNSTABLE";
  sla: string;
}

export interface Order {
  id: string;
  resellerName: string;
  productName: string;
  serviceType: ServiceType;
  amount: number;
  profit: number;
  status: OrderStatus;
  date: string;
  provider: string;
  executionTime: string;
}

// New Interface for Service Type Configuration
export interface ServiceDefinition {
  code: ServiceType;
  name: string;
  description: string;
  communication: {
    emailSubject: string;
    emailTemplate: string;
    smsTemplate: string;
    supportNote: string;
  };
  apiConfig: {
    endpointUrl: string;
    method: "POST" | "GET";
    authType: "BEARER" | "BASIC" | "API_KEY";
    headers: string; // JSON string representation
    bodyTemplate: string; // JSON structure for body
  };
}

// --- PURE DATA (NO JSX) ---

export const publishers: Publisher[] = [
  { id: "PUB-01", name: "Garena", code: "garena", logoIcon: "Zap", country: "VN", status: "ACTIVE", serviceCount: 8 },
  { id: "PUB-02", name: "Riot Games", code: "riot", logoIcon: "Sword", country: "US", status: "ACTIVE", serviceCount: 4 },
  { id: "PUB-03", name: "Netflix", code: "netflix", logoIcon: "Ticket", country: "US", status: "ACTIVE", serviceCount: 2 },
  { id: "PUB-04", name: "Viettel", code: "viettel", logoIcon: "Smartphone", country: "VN", status: "ACTIVE", serviceCount: 6 },
  { id: "PUB-05", name: "Steam", code: "steam", logoIcon: "Gamepad2", country: "US", status: "ACTIVE", serviceCount: 15 },
];

export const masterProducts: MasterProduct[] = [
  { id: "MP-01", name: "Kim Cương Free Fire", code: "free-fire-topup", serviceType: "GAME_TOPUP", publisherId: "PUB-01", deliveryMode: "AUTO", inputFields: ["Player ID"], tags: ["mobile", "bắn súng"], status: "ACTIVE" },
  { id: "MP-02", name: "Valorant Points (VNG)", code: "valorant-points", serviceType: "GAME_TOPUP", publisherId: "PUB-02", deliveryMode: "AUTO", inputFields: ["Riot ID"], tags: ["fps", "pc"], status: "ACTIVE" },
  { id: "MP-03", name: "Tài Khoản Netflix Premium", code: "netflix-sub", serviceType: "SUBSCRIPTION", publisherId: "PUB-03", deliveryMode: "SEMI_AUTO", inputFields: ["Email"], tags: ["phim ảnh"], status: "ACTIVE" },
  { id: "MP-04", name: "Thẻ Cào Viettel", code: "viettel-card", serviceType: "TELCO_CARD", publisherId: "PUB-04", deliveryMode: "AUTO", inputFields: [], tags: ["viễn thông"], status: "ACTIVE" },
];

export const packages: ProductPackage[] = [
  { id: "PKG-01", productId: "MP-01", name: "100 Kim Cương", code: "FF-100", baseCost: 19000, floorPrice: 20000, listPrice: 22000, status: "ACTIVE" },
  { id: "PKG-02", productId: "MP-01", name: "520 Kim Cương", code: "FF-520", baseCost: 95000, floorPrice: 98000, listPrice: 109000, status: "ACTIVE" },
  { id: "PKG-03", productId: "MP-02", name: "1200 VP", code: "VAL-1200", baseCost: 220000, floorPrice: 225000, listPrice: 240000, status: "ACTIVE" },
  { id: "PKG-04", productId: "MP-03", name: "1 Tháng (4K Ultra)", code: "NF-1M-4K", baseCost: 60000, floorPrice: 65000, listPrice: 89000, status: "ACTIVE" },
  { id: "PKG-05", productId: "MP-04", name: "Thẻ 50.000đ", code: "VT-50", baseCost: 48500, floorPrice: 49000, listPrice: 50000, status: "ACTIVE" },
];

export const providers: Provider[] = [
  { id: "PRV-01", name: "Kho Tổng Razer", type: "API", balance: 350000000, currency: "VND", status: "CONNECTED", sla: "Tức thì" },
  { id: "PRV-02", name: "Đại Lý Thẻ Cào 1", type: "MANUAL", balance: 120000000, currency: "VND", status: "CONNECTED", sla: "2-4h" },
  { id: "PRV-03", name: "Garena API Direct", type: "API", balance: 15000000, currency: "VND", status: "UNSTABLE", sla: "15p" },
];

export const inventory: InventoryItem[] = [
  { id: "INV-991", packageId: "PKG-03", packageName: "Valorant 1200 VP", serviceType: "GAME_CARD", game: "Valorant", serial: "RW-9918-221", pin: "39284-11231-11231", importDate: "20/05/2024", status: "AVAILABLE", provider: "Kho Tổng Razer" },
  { id: "INV-992", packageId: "PKG-03", packageName: "Valorant 1200 VP", serviceType: "GAME_CARD", game: "Valorant", serial: "RW-9918-222", pin: "99812-44122-12311", importDate: "20/05/2024", status: "AVAILABLE", provider: "Kho Tổng Razer" },
  { id: "INV-993", packageId: "PKG-04", packageName: "Netflix 1 Tháng 4K", serviceType: "GAME_ACCOUNT", game: "Netflix", username: "cust22@gmail.com", password: "password123", serial: "NF-ACCOUNT-22", importDate: "21/05/2024", status: "SOLD", provider: "Đại Lý Thẻ Cào 1" },
  { id: "INV-994", packageId: "PKG-04", packageName: "Netflix 1 Tháng 4K", serviceType: "GAME_ACCOUNT", game: "Netflix", username: "cust23@gmail.com", password: "password456", serial: "NF-ACCOUNT-23", expiryDate: "01/06/2024", importDate: "21/05/2024", status: "EXPIRED", provider: "Đại Lý Thẻ Cào 1" },
  { id: "INV-995", packageId: "PKG-05", packageName: "Viettel 50k", serviceType: "TELCO_CARD", game: "Viettel", serial: "100022938812", pin: "558123991283", importDate: "22/05/2024", status: "AVAILABLE", provider: "Đại Lý Thẻ Cào 1" },
  { id: "INV-996", packageId: "PKG-06", packageName: "Acc Genshin Impact VIP", serviceType: "GAME_ACCOUNT", game: "Genshin Impact", username: "traveler_99", password: "securePass!", importDate: "19/05/2024", status: "AVAILABLE", provider: "ShopAcc Pro" },
  { id: "INV-997", packageId: "PKG-07", packageName: "Windows 11 Pro Key", serviceType: "SOFTWARE_KEY", game: "Microsoft", serial: "XXXXX-XXXXX-XXXXX-XXXXX", importDate: "15/05/2024", status: "AVAILABLE", provider: "Microsoft Partner" },
  { id: "INV-998", packageId: "PKG-01", packageName: "Garena Shell 200", serviceType: "GAME_CARD", game: "Garena", serial: "GR-8812-111", pin: "123123123", importDate: "23/05/2024", status: "LOCKED", provider: "Garena API Direct" },
];

export const recentOrders: Order[] = [
  { id: "ORD-9821", resellerName: "ShopAcc Pro", productName: "Free Fire - 100 KC", serviceType: "GAME_TOPUP", amount: 22000, profit: 3000, status: "SUCCESS", date: "2 phút trước", provider: "Kho Tổng Razer", executionTime: "2s" },
  { id: "ORD-9822", resellerName: "Khách Lẻ", productName: "Netflix - 1 Tháng", serviceType: "SUBSCRIPTION", amount: 89000, profit: 24000, status: "PROCESSING", date: "5 phút trước", provider: "Đại Lý Thẻ Cào 1", executionTime: "Chờ duyệt" },
  { id: "ORD-9823", resellerName: "Đại lý Cấp 2", productName: "Viettel 50k", serviceType: "TELCO_CARD", amount: 49500, profit: 1000, status: "FAILED", date: "12 phút trước", provider: "Garena API Direct", executionTime: "Timeout" },
  { id: "ORD-9824", resellerName: "ShopAcc Pro", productName: "Valorant - 1200 VP", serviceType: "GAME_CARD", amount: 240000, profit: 20000, status: "CREATED", date: "15 phút trước", provider: "Kho Tổng Razer", executionTime: "-" },
];

export const serviceDefinitions: ServiceDefinition[] = [
  {
    code: "GAME_TOPUP",
    name: "Nạp Game Trực Tiếp",
    description: "Nạp tiền/vật phẩm trực tiếp vào tài khoản game thông qua Player ID hoặc Username.",
    communication: {
      emailSubject: "[V-Items] Nạp thành công đơn hàng #{ORDER_ID}",
      emailTemplate: "Xin chào {CUSTOMER_NAME},\nĐơn hàng nạp game {PRODUCT_NAME} của bạn đã hoàn tất.\nSố tiền: {AMOUNT}\nID nhân vật: {PLAYER_ID}",
      smsTemplate: "V-Items: Don hang {ORDER_ID} da nap thanh cong. Cam on ban.",
      supportNote: "Yêu cầu khách hàng cung cấp đúng Server và ID nhân vật. Không cần mật khẩu."
    },
    apiConfig: {
      endpointUrl: "https://api.partner-gateway.com/v1/topup",
      method: "POST",
      authType: "API_KEY",
      headers: "{\n  \"Content-Type\": \"application/json\",\n  \"X-Partner-ID\": \"VITEMS_01\"\n}",
      bodyTemplate: "{\n  \"game_code\": \"{GAME_CODE}\",\n  \"player_id\": \"{INPUT_1}\",\n  \"package_id\": \"{SKU}\"\n}"
    }
  },
  {
    code: "GAME_CARD",
    name: "Mã Thẻ Game / Code",
    description: "Phân phối mã thẻ cào hoặc mã quà tặng (Giftcode) qua email/SMS.",
    communication: {
      emailSubject: "[V-Items] Mã thẻ đơn hàng #{ORDER_ID}",
      emailTemplate: "Cảm ơn bạn đã mua hàng.\nSản phẩm: {PRODUCT_NAME}\nSerial: {SERIAL}\nMã thẻ: {PIN_CODE}\nHạn sử dụng: {EXPIRY}",
      smsTemplate: "Ma the cua ban: {PIN_CODE}. Serial: {SERIAL}. Vui long khong chia se cho nguoi khac.",
      supportNote: "Nếu thẻ lỗi, yêu cầu khách gửi ảnh chụp màn hình lúc nạp."
    },
    apiConfig: {
      endpointUrl: "https://stock.provider.com/api/get-card",
      method: "POST",
      authType: "BEARER",
      headers: "{\n  \"Authorization\": \"Bearer {TOKEN}\"\n}",
      bodyTemplate: "{\n  \"product_type\": \"card\",\n  \"amount\": {VALUE},\n  \"quantity\": 1\n}"
    }
  },
  {
    code: "GAME_ACCOUNT",
    name: "Tài Khoản Game / App",
    description: "Bán tài khoản game hoặc ứng dụng có sẵn (Netflix, Spotify, Genshin...).",
    communication: {
      emailSubject: "[V-Items] Thông tin tài khoản đơn hàng #{ORDER_ID}",
      emailTemplate: "Tài khoản của bạn:\nUser: {USERNAME}\nPass: {PASSWORD}\nVui lòng đổi mật khẩu sau khi nhận.",
      smsTemplate: "Tai khoan: {USERNAME} / {PASSWORD}. Doi mat khau ngay sau khi nhan.",
      supportNote: "Bảo hành 1 đổi 1 trong 24h nếu sai mật khẩu."
    },
    apiConfig: {
      endpointUrl: "https://accounts.warehouse.com/v2/claim",
      method: "POST",
      authType: "BASIC",
      headers: "{}",
      bodyTemplate: "{\n  \"category\": \"{CATEGORY_ID}\"\n}"
    }
  }
];

export const chartData = [
  { name: "00:00", revenue: 5000000 }, { name: "04:00", revenue: 3500000 }, { name: "08:00", revenue: 18000000 },
  { name: "12:00", revenue: 25000000 }, { name: "16:00", revenue: 21500000 }, { name: "20:00", revenue: 32000000 },
  { name: "23:59", revenue: 12000000 },
];