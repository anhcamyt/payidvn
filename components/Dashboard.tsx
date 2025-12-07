"use client"

import * as React from "react"
import { 
  ArrowRightLeft, Database, Globe, Layers, LayoutDashboard, 
  Menu, PackageCheck, RefreshCcw, Search, Server, Plus, X, LogOut,
  Truck, Settings
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { ThemeToggle } from "./ThemeToggle"
import { Overview } from "./dashboard/Overview"
import { Publishers } from "./dashboard/Publishers"
import { Catalog } from "./dashboard/Catalog"
import { Inventory } from "./dashboard/Inventory"
import { Providers } from "./dashboard/Providers"
import { Orders } from "./dashboard/Orders"
import { Shipping } from "./dashboard/Shipping"
import { ServiceTypes } from "./dashboard/ServiceTypes"
import { cn } from "../lib/utils"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = React.useState<"overview" | "publishers" | "catalog" | "inventory" | "providers" | "orders" | "shipping" | "services">("overview")
  const [loading, setLoading] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  const handleRefresh = () => {
    setLoading(true)
    toast.info("Đang đồng bộ hệ thống", { description: "Cập nhật tồn kho và số dư nhà cung cấp." })
    setTimeout(() => {
      setLoading(false)
      toast.success("Đồng bộ hoàn tất", { description: "Tỷ giá và tồn kho đã được cập nhật." })
    }, 1500)
  }

  const NavItem = ({ 
    tab, 
    label, 
    icon: Icon 
  }: { 
    tab: typeof activeTab, 
    label: string, 
    icon: React.ElementType 
  }) => (
    <Button 
      variant={activeTab === tab ? "secondary" : "ghost"} 
      onClick={() => {
        setActiveTab(tab)
        setMobileMenuOpen(false)
      }} 
      className={cn(
        "justify-start h-10 w-full xl:w-auto xl:h-8", 
        activeTab === tab && "bg-secondary font-medium"
      )}
    >
      <Icon className="mr-2 h-4 w-4" /> {label}
    </Button>
  )

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40 dark:bg-muted/10">
      {/* --- HEADER --- */}
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 shadow-sm">
        <Button 
            variant="ghost" 
            size="icon" 
            className="xl:hidden" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        <div className="flex items-center gap-2 font-bold text-lg md:text-xl text-primary">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Layers className="h-5 w-5" />
          </div>
          <span className="hidden sm:inline-block tracking-tight">V-Items<span className="text-primary/60 font-normal">Admin</span></span>
        </div>
        
        {/* Desktop Navigation Tabs */}
        <nav className="hidden xl:flex items-center gap-1 text-sm font-medium ml-6">
          <NavItem tab="overview" label="Tổng Quan" icon={LayoutDashboard} />
          <NavItem tab="publishers" label="Nhà Phát Hành" icon={Globe} />
          <NavItem tab="catalog" label="Sản Phẩm" icon={Database} />
          <NavItem tab="services" label="Cấu Hình Dịch Vụ" icon={Settings} />
          <NavItem tab="inventory" label="Quản Lý Kho" icon={PackageCheck} />
          <NavItem tab="shipping" label="Quản Lý Giao Hàng" icon={Truck} />
          <NavItem tab="providers" label="Nhà Cung Cấp" icon={Server} />
          <NavItem tab="orders" label="Giao Dịch" icon={ArrowRightLeft} />
        </nav>

        <div className="ml-auto flex items-center gap-2 md:gap-4">
           <div className="hidden md:flex items-center gap-4 text-sm mr-2">
                <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-muted-foreground">Hệ thống: <span className="text-foreground font-medium">Ổn định</span></span>
                </div>
           </div>
          <ThemeToggle />
          <Button size="icon" variant="ghost" className="rounded-full">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
              AD
            </div>
          </Button>
        </div>
      </header>

      {/* --- MOBILE MENU OVERLAY --- */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity" 
            onClick={() => setMobileMenuOpen(false)}
          />
          {/* Drawer */}
          <div className="absolute inset-y-0 left-0 w-3/4 max-w-xs border-r bg-background p-6 shadow-lg transition-transform animate-in slide-in-from-left duration-300">
            <div className="flex items-center gap-2 font-bold text-xl text-primary mb-8">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Layers className="h-5 w-5" />
              </div>
              <span>V-Items</span>
            </div>
            
            <div className="flex flex-col gap-2">
              <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">Chức Năng</div>
              <NavItem tab="overview" label="Tổng Quan" icon={LayoutDashboard} />
              <NavItem tab="publishers" label="Nhà Phát Hành" icon={Globe} />
              <NavItem tab="catalog" label="Danh Mục Sản Phẩm" icon={Database} />
              <NavItem tab="services" label="Cấu Hình Dịch Vụ" icon={Settings} />
              <NavItem tab="inventory" label="Quản Lý Kho" icon={PackageCheck} />
              <NavItem tab="shipping" label="Quản Lý Giao Hàng" icon={Truck} />
              <NavItem tab="providers" label="Đối Tác / API" icon={Server} />
              <NavItem tab="orders" label="Lịch Sử Giao Dịch" icon={ArrowRightLeft} />
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <Button variant="outline" className="w-full justify-start text-muted-foreground">
                <LogOut className="mr-2 h-4 w-4" /> Đăng Xuất
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* --- MAIN CONTENT --- */}
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 overflow-hidden">
        
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight capitalize truncate max-w-[300px] sm:max-w-none">
              {activeTab === 'overview' ? 'Tổng Quan Hệ Thống' :
               activeTab === 'publishers' ? 'Quản Lý Nhà Phát Hành' : 
               activeTab === 'catalog' ? 'Danh Mục Sản Phẩm Chính' : 
               activeTab === 'services' ? 'Cấu Hình Loại Dịch Vụ' : 
               activeTab === 'inventory' ? 'Quản Lý Kho Số (Digital)' :
               activeTab === 'shipping' ? 'Phân Phối & Gửi Tin' :
               activeTab === 'providers' ? 'Kênh Phân Phối & Nhà Cung Cấp' :
               'Nhật Ký Giao Dịch'}
            </h1>
            <p className="text-sm text-muted-foreground hidden sm:block">
                {activeTab === 'overview' && "Giám sát hiệu suất kinh doanh và rủi ro thời gian thực."}
                {activeTab === 'publishers' && "Quản lý các thương hiệu game, nhà mạng và dịch vụ."}
                {activeTab === 'catalog' && "Cấu hình sản phẩm, gói nạp và bảng giá niêm yết."}
                {activeTab === 'services' && "Thiết lập mẫu tin nhắn và thông số API theo loại dịch vụ."}
                {activeTab === 'inventory' && "Kiểm soát kho thẻ, tài khoản game và key phần mềm."}
                {activeTab === 'shipping' && "Theo dõi trạng thái gửi email, SMS và webhook."}
                {activeTab === 'providers' && "Giám sát số dư, kết nối API và độ trễ nhà cung cấp."}
                {activeTab === 'orders' && "Kiểm tra dòng tiền và trạng thái xử lý đơn hàng."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
             {(activeTab === 'orders' || activeTab === 'shipping' || activeTab === 'inventory') && (
                <div className="relative flex-grow sm:flex-grow-0">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input className="w-full sm:w-[200px] pl-8 h-9" placeholder={activeTab === 'shipping' ? "Người nhận..." : activeTab === 'inventory' ? "Serial / Tên..." : "Mã ĐH / User..."} />
                </div>
            )}
            <div className="flex gap-2 ml-auto sm:ml-0">
              <Button variant="outline" size="sm" onClick={handleRefresh} disabled={loading}>
                <RefreshCcw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                <span className="hidden xs:inline">Đồng bộ</span>
              </Button>
              {(activeTab === 'catalog' || activeTab === 'publishers' || activeTab === 'shipping' || activeTab === 'inventory') && (
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" /> <span className="hidden xs:inline">Thêm Mới</span><span className="xs:hidden">Thêm</span>
                  </Button>
              )}
            </div>
          </div>
        </div>

        {/* --- DYNAMIC TAB CONTENT --- */}
        <div className="w-full space-y-4">
            {activeTab === "overview" && <Overview />}
            {activeTab === "publishers" && <Publishers />}
            {activeTab === "catalog" && <Catalog />}
            {activeTab === "services" && <ServiceTypes />}
            {activeTab === "inventory" && <Inventory />}
            {activeTab === "shipping" && <Shipping />}
            {activeTab === "providers" && <Providers />}
            {activeTab === "orders" && <Orders />}
        </div>
        
      </main>
    </div>
  )
}