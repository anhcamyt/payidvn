"use client"

import * as React from "react"
import { 
  Zap, CreditCard, Smartphone, Users, Key, CalendarClock, Gift, Sword, UserCircle, Box
} from "lucide-react"
import { Badge } from "./ui/badge"
import { ServiceType, OrderStatus } from "../lib/mock-data"

export const formatVND = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

export const getServiceName = (type: ServiceType) => {
    switch (type) {
        case "GAME_TOPUP": return "Nạp Game";
        case "GAME_CARD": return "Thẻ Game";
        case "TELCO_CARD": return "Thẻ ĐT";
        case "GAME_SERVICE": return "Cày Thuê";
        case "SOFTWARE_KEY": return "Key Phần Mềm";
        case "SUBSCRIPTION": return "Gói Đăng Ký";
        case "GIFT_CARD": return "Gift Card";
        case "GAME_ITEM": return "Vật Phẩm";
        case "GAME_ACCOUNT": return "Tài Khoản";
        default: return type;
    }
}

export const CategoryIcon = ({ category }: { category: ServiceType }) => {
  switch (category) {
    case "GAME_TOPUP": return <Zap className="h-4 w-4 text-yellow-500" />;
    case "GAME_CARD": return <CreditCard className="h-4 w-4 text-blue-500" />;
    case "TELCO_CARD": return <Smartphone className="h-4 w-4 text-green-500" />;
    case "GAME_SERVICE": return <Users className="h-4 w-4 text-purple-500" />;
    case "SOFTWARE_KEY": return <Key className="h-4 w-4 text-slate-500" />;
    case "SUBSCRIPTION": return <CalendarClock className="h-4 w-4 text-red-500" />;
    case "GIFT_CARD": return <Gift className="h-4 w-4 text-pink-500" />;
    case "GAME_ITEM": return <Sword className="h-4 w-4 text-orange-500" />;
    case "GAME_ACCOUNT": return <UserCircle className="h-4 w-4 text-indigo-500" />;
    default: return <Box className="h-4 w-4" />;
  }
}

export const StatusBadge = ({ status }: { status: OrderStatus | string }) => {
    let variant: "default" | "secondary" | "destructive" | "outline" | "success" | "warning" = "default";
    const s = status ? status.toUpperCase() : "UNKNOWN";
    let label = s;

    // Translation Map
    const translations: Record<string, string> = {
        "SUCCESS": "Thành Công",
        "ACTIVE": "Hoạt Động",
        "CONNECTED": "Đã Kết Nối",
        "AVAILABLE": "Sẵn Sàng",
        "PROCESSING": "Đang Xử Lý",
        "CREATED": "Mới Tạo",
        "PAID": "Đã Thanh Toán",
        "FAILED": "Thất Bại",
        "BLOCKED": "Bị Khóa",
        "DISCONNECTED": "Mất Kết Nối",
        "EXPIRED": "Hết Hạn",
        "UNSTABLE": "Chập Chờn",
        "HIDDEN": "Đang Ẩn",
        "SOLD": "Đã Bán",
        "LOCKED": "Đang Khóa",
        "MAINTENANCE": "Bảo Trì",
        "MANUAL": "Thủ Công",
        "PARTIAL_SUCCESS": "Một Phần"
    };

    if (translations[s]) label = translations[s];
    
    if (["SUCCESS", "ACTIVE", "CONNECTED", "AVAILABLE"].includes(s)) variant = "success";
    else if (["PROCESSING", "CREATED", "PAID"].includes(s)) variant = "warning";
    else if (["FAILED", "BLOCKED", "DISCONNECTED", "EXPIRED", "UNSTABLE"].includes(s)) variant = "destructive";
    else if (["HIDDEN", "SOLD", "LOCKED"].includes(s)) variant = "secondary";
    else if (["MAINTENANCE", "MANUAL"].includes(s)) variant = "warning";
    else variant = "outline";

    return <Badge variant={variant} className="text-[10px] uppercase whitespace-nowrap">{label}</Badge>
}