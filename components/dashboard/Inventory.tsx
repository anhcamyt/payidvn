
"use client"

import * as React from "react"
import { FileSpreadsheet, Plus, Filter, Eye, EyeOff, Copy } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card"
import { Button } from "../ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { inventory, InventoryItem } from "../../lib/mock-data"
import { StatusBadge, CategoryIcon } from "../Shared"
import { toast } from "sonner"

export function Inventory() {
  const [filterService, setFilterService] = React.useState("ALL")
  const [filterGame, setFilterGame] = React.useState("ALL")
  const [filterStatus, setFilterStatus] = React.useState("ALL")
  const [filterProvider, setFilterProvider] = React.useState("ALL") // New filter state
  const [revealedItems, setRevealedItems] = React.useState<string[]>([])

  // Derived lists for filters
  const uniqueGames = Array.from(new Set(inventory.map(item => item.game))).sort()
  const uniqueServices = Array.from(new Set(inventory.map(item => item.serviceType))).sort()
  const uniqueProviders = Array.from(new Set(inventory.map(item => item.provider))).sort() // New derived list

  const toggleReveal = (id: string) => {
    setRevealedItems(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success("Đã sao chép nội dung")
  }

  const filteredInventory = inventory.filter(item => {
    if (filterService !== "ALL" && item.serviceType !== filterService) return false;
    if (filterGame !== "ALL" && item.game !== filterGame) return false;
    if (filterStatus !== "ALL" && item.status !== filterStatus) return false;
    if (filterProvider !== "ALL" && item.provider !== filterProvider) return false; // New filter logic
    return true;
  })

  const resetFilters = () => {
    setFilterService("ALL"); 
    setFilterGame("ALL"); 
    setFilterStatus("ALL");
    setFilterProvider("ALL");
  }

  const renderContent = (item: InventoryItem) => {
    const isRevealed = revealedItems.includes(item.id);

    if (item.serviceType === "GAME_ACCOUNT") {
      return (
        <div className="flex flex-col text-xs font-mono gap-1">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground w-8">User:</span>
            <span>{item.username}</span>
            <Copy className="h-3 w-3 cursor-pointer hover:text-primary" onClick={() => copyToClipboard(item.username || "")} />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground w-8">Pass:</span>
            <span className={!isRevealed ? "blur-sm select-none" : "bg-yellow-100 dark:bg-yellow-900/30 px-1 rounded"}>
              {item.password || "********"}
            </span>
          </div>
        </div>
      )
    }

    // Default for Cards/Keys
    return (
      <div className="flex flex-col text-xs font-mono gap-1">
        <div className="flex items-center gap-2">
            <span className="text-muted-foreground w-8">Serial:</span>
            <span>{item.serial}</span>
            <Copy className="h-3 w-3 cursor-pointer hover:text-primary" onClick={() => copyToClipboard(item.serial || "")} />
        </div>
        <div className="flex items-center gap-2">
             <span className="text-muted-foreground w-8">Code:</span>
             <span className={!isRevealed ? "blur-sm select-none" : "bg-yellow-100 dark:bg-yellow-900/30 px-1 rounded"}>
                {item.pin || item.serial}
             </span>
        </div>
      </div>
    )
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div>
            <CardTitle>Quản Lý Kho Hàng Số</CardTitle>
            <CardDescription>Kiểm soát mã thẻ, tài khoản game và key bản quyền (FIFO).</CardDescription>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button variant="outline" className="flex-1 sm:flex-none"><FileSpreadsheet className="mr-2 h-4 w-4" /> Xuất Excel</Button>
            <Button className="flex-1 sm:flex-none"><Plus className="mr-2 h-4 w-4" /> Nhập Kho</Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col xl:flex-row gap-2 flex-wrap">
           <div className="w-full sm:w-[200px]">
             <Select value={filterService} onValueChange={setFilterService}>
                <SelectTrigger>
                    <SelectValue placeholder="Loại Dịch Vụ" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="ALL">Tất Cả Dịch Vụ</SelectItem>
                    {uniqueServices.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
             </Select>
           </div>
           
           <div className="w-full sm:w-[200px]">
             <Select value={filterGame} onValueChange={setFilterGame}>
                <SelectTrigger>
                    <SelectValue placeholder="Game / Ứng Dụng" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="ALL">Tất Cả Game</SelectItem>
                    {uniqueGames.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                </SelectContent>
             </Select>
           </div>

           <div className="w-full sm:w-[200px]">
             <Select value={filterProvider} onValueChange={setFilterProvider}>
                <SelectTrigger>
                    <SelectValue placeholder="Nguồn / Kho" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="ALL">Tất Cả Nguồn</SelectItem>
                    {uniqueProviders.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                </SelectContent>
             </Select>
           </div>

            <div className="w-full sm:w-[150px]">
             <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                    <SelectValue placeholder="Trạng Thái" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="ALL">Tất Cả</SelectItem>
                    <SelectItem value="AVAILABLE">Sẵn Sàng</SelectItem>
                    <SelectItem value="SOLD">Đã Bán</SelectItem>
                    <SelectItem value="LOCKED">Đang Khóa</SelectItem>
                    <SelectItem value="EXPIRED">Hết Hạn</SelectItem>
                </SelectContent>
             </Select>
           </div>
           
           <Button variant="ghost" size="icon" onClick={resetFilters} title="Xóa bộ lọc">
               <Filter className="h-4 w-4 text-muted-foreground" />
           </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="relative w-full overflow-auto rounded-md border">
          <table className="w-full caption-bottom text-sm text-left min-w-[900px]">
            <thead className="[&_tr]:border-b bg-muted/30">
              <tr className="border-b transition-colors hover:bg-muted/50">
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Sản Phẩm / Game</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Chi Tiết (Tài Khoản / Mã)</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Ngày Nhập</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Hết Hạn</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Nguồn Nhập</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Trạng Thái</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.length === 0 ? (
                  <tr>
                      <td colSpan={7} className="p-8 text-center text-muted-foreground">Không tìm thấy sản phẩm nào trong kho.</td>
                  </tr>
              ) : filteredInventory.map(item => (
                <tr key={item.id} className="border-b transition-colors hover:bg-muted/50">
                  <td className="p-4 align-middle">
                      <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-md bg-secondary flex items-center justify-center">
                              <CategoryIcon category={item.serviceType} />
                          </div>
                          <div>
                              <div className="font-medium">{item.packageName}</div>
                              <div className="text-[10px] text-muted-foreground uppercase">{item.serviceType.replace('_', ' ')}</div>
                          </div>
                      </div>
                  </td>
                  <td className="p-4 align-middle">
                    {renderContent(item)}
                  </td>
                  <td className="p-4 align-middle text-muted-foreground text-xs">{item.importDate}</td>
                  <td className="p-4 align-middle text-muted-foreground text-xs">
                    {item.expiryDate ? item.expiryDate : <span className="text-green-600">Vĩnh Viễn</span>}
                  </td>
                  <td className="p-4 align-middle text-xs">{item.provider}</td>
                  <td className="p-4 align-middle text-right">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="p-4 align-middle text-right">
                     <Button variant="ghost" size="sm" onClick={() => toggleReveal(item.id)}>
                        {revealedItems.includes(item.id) ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                     </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
