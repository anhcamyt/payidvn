"use client"

import * as React from "react"
import { ChevronDown, ChevronRight, Settings2, Plus, Save, Package, Search, Filter, X } from "lucide-react"
import { Card } from "../ui/card"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { masterProducts as initialProducts, packages as initialPackages, MasterProduct, ProductPackage, ServiceType } from "../../lib/mock-data"
import { CategoryIcon, StatusBadge, formatVND, getServiceName } from "../Shared"
import { toast } from "sonner"

export function Catalog() {
  const [products, setProducts] = React.useState<MasterProduct[]>(initialProducts)
  const [productListPackages, setProductListPackages] = React.useState<ProductPackage[]>(initialPackages)
  const [expandedProduct, setExpandedProduct] = React.useState<string | null>(null)
  
  // Filter States
  const [searchTerm, setSearchTerm] = React.useState("")
  const [filterType, setFilterType] = React.useState("ALL")
  const [filterStatus, setFilterStatus] = React.useState("ALL")

  // Dialog States
  const [isAddProductOpen, setIsAddProductOpen] = React.useState(false)
  const [isAddPackageOpen, setIsAddPackageOpen] = React.useState(false)
  const [selectedProductIdForPackage, setSelectedProductIdForPackage] = React.useState<string | null>(null)

  // Form States
  const [newProduct, setNewProduct] = React.useState<Partial<MasterProduct>>({
    name: "",
    code: "",
    serviceType: "GAME_TOPUP",
    publisherId: "PUB-01",
    deliveryMode: "AUTO",
    tags: [],
    status: "ACTIVE"
  })

  const [newPackage, setNewPackage] = React.useState<Partial<ProductPackage>>({
    name: "",
    code: "",
    baseCost: 0,
    floorPrice: 0,
    listPrice: 0,
    status: "ACTIVE"
  })

  // Filter Logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      product.code.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === "ALL" || product.serviceType === filterType;
    const matchesStatus = filterStatus === "ALL" || product.status === filterStatus;

    return matchesSearch && matchesType && matchesStatus;
  });

  const clearFilters = () => {
    setSearchTerm("");
    setFilterType("ALL");
    setFilterStatus("ALL");
  }

  const toggleProduct = (id: string) => {
    if (expandedProduct === id) setExpandedProduct(null);
    else setExpandedProduct(id);
  }

  const handleCreateProduct = () => {
    if (!newProduct.name || !newProduct.code) {
      toast.error("Vui lòng điền tên và mã sản phẩm");
      return;
    }

    const product: MasterProduct = {
      id: `MP-${Math.floor(Math.random() * 1000)}`,
      name: newProduct.name || "",
      code: newProduct.code || "",
      serviceType: newProduct.serviceType as ServiceType,
      publisherId: newProduct.publisherId || "PUB-01",
      deliveryMode: newProduct.deliveryMode as "AUTO" | "SEMI_AUTO" | "MANUAL",
      inputFields: ["User ID"],
      tags: ["mới"],
      status: "ACTIVE"
    };

    setProducts([...products, product]);
    setIsAddProductOpen(false);
    toast.success("Đã tạo sản phẩm mới", { description: product.name });
    
    // Reset form
    setNewProduct({
      name: "",
      code: "",
      serviceType: "GAME_TOPUP",
      publisherId: "PUB-01",
      deliveryMode: "AUTO",
      tags: [],
      status: "ACTIVE"
    });
  }

  const openAddPackage = (productId: string) => {
    setSelectedProductIdForPackage(productId);
    setIsAddPackageOpen(true);
  }

  const handleCreatePackage = () => {
    if (!newPackage.name || !newPackage.code || !selectedProductIdForPackage) {
      toast.error("Vui lòng điền đầy đủ thông tin gói");
      return;
    }

    const pkg: ProductPackage = {
      id: `PKG-${Math.floor(Math.random() * 1000)}`,
      productId: selectedProductIdForPackage,
      name: newPackage.name || "",
      code: newPackage.code || "",
      baseCost: Number(newPackage.baseCost),
      floorPrice: Number(newPackage.floorPrice),
      listPrice: Number(newPackage.listPrice),
      status: "ACTIVE"
    };

    setProductListPackages([...productListPackages, pkg]);
    setIsAddPackageOpen(false);
    toast.success("Đã thêm gói cấu hình mới");

    // Reset
    setNewPackage({
        name: "",
        code: "",
        baseCost: 0,
        floorPrice: 0,
        listPrice: 0,
        status: "ACTIVE"
    });
  }

  return (
    <div className="space-y-4">
      {/* --- Action Bar & Filters --- */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-2 justify-between items-start sm:items-center">
            {/* Search & Filter Inputs */}
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto flex-1">
                <div className="relative w-full sm:w-[250px]">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Tìm tên hoặc mã SP..." 
                        className="pl-8" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                
                <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue placeholder="Loại dịch vụ" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ALL">Tất cả loại</SelectItem>
                        <SelectItem value="GAME_TOPUP">Nạp Game</SelectItem>
                        <SelectItem value="GAME_CARD">Thẻ Game</SelectItem>
                        <SelectItem value="TELCO_CARD">Thẻ Điện Thoại</SelectItem>
                        <SelectItem value="SUBSCRIPTION">Gói Đăng Ký</SelectItem>
                        <SelectItem value="SOFTWARE_KEY">Key Phần Mềm</SelectItem>
                    </SelectContent>
                </Select>

                <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-full sm:w-[150px]">
                        <SelectValue placeholder="Trạng thái" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ALL">Tất cả trạng thái</SelectItem>
                        <SelectItem value="ACTIVE">Hoạt Động</SelectItem>
                        <SelectItem value="MAINTENANCE">Bảo Trì</SelectItem>
                        <SelectItem value="HIDDEN">Đang Ẩn</SelectItem>
                    </SelectContent>
                </Select>

                {(searchTerm || filterType !== "ALL" || filterStatus !== "ALL") && (
                    <Button variant="ghost" size="icon" onClick={clearFilters} title="Xóa bộ lọc">
                        <X className="h-4 w-4 text-muted-foreground" />
                    </Button>
                )}
            </div>

            {/* Add Button */}
            <Button onClick={() => setIsAddProductOpen(true)} className="shrink-0">
                <Plus className="mr-2 h-4 w-4" /> Tạo Sản Phẩm
            </Button>
        </div>
      </div>

      {/* --- Product List --- */}
      <div className="space-y-4">
          {filteredProducts.length === 0 ? (
              <div className="text-center py-10 border rounded-lg border-dashed bg-muted/20">
                  <Filter className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <h3 className="text-lg font-medium">Không tìm thấy sản phẩm</h3>
                  <p className="text-sm text-muted-foreground mt-1">Vui lòng thử lại với từ khóa hoặc bộ lọc khác.</p>
                  <Button variant="link" onClick={clearFilters} className="mt-2">Xóa bộ lọc</Button>
              </div>
          ) : (
              filteredProducts.map(product => {
                const isExpanded = expandedProduct === product.id;
                const currentPackages = productListPackages.filter(p => p.productId === product.id);

                return (
                  <Card key={product.id} className={`transition-all ${isExpanded ? 'ring-2 ring-primary/20' : ''}`}>
                    <div className="p-4 flex flex-col sm:flex-row items-center gap-4 cursor-pointer hover:bg-muted/30 transition-colors" onClick={() => toggleProduct(product.id)}>
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary shrink-0">
                        <CategoryIcon category={product.serviceType} />
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <div className="flex items-center justify-center sm:justify-start gap-2">
                          <h3 className="text-base font-bold">{product.name}</h3>
                          <Badge variant="outline" className="text-[10px]">{product.code}</Badge>
                        </div>
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs text-muted-foreground mt-1">
                          <span>{getServiceName(product.serviceType)}</span>
                          <span className="hidden sm:inline">•</span>
                          <span>{product.deliveryMode === 'AUTO' ? 'Tự Động' : 'Thủ Công'}</span>
                          <span className="hidden sm:inline">•</span>
                          <span className="uppercase">{product.tags.join(', ')}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto justify-between sm:justify-end mt-2 sm:mt-0">
                        <div className="text-right hidden sm:block">
                          <p className="text-sm font-medium">{currentPackages.length} Gói Cước</p>
                          <p className="text-xs text-muted-foreground">Quản lý bởi Hệ Thống</p>
                        </div>
                        <StatusBadge status={product.status} />
                        <Button variant="ghost" size="icon">
                          {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="border-t bg-muted/10 p-0 sm:p-4">
                        <div className="rounded-none sm:rounded-md border-0 sm:border bg-background overflow-hidden">
                          <div className="overflow-x-auto">
                            <table className="w-full text-sm min-w-[700px]">
                              <thead className="text-muted-foreground bg-muted/30">
                                <tr>
                                  <th className="px-4 py-3 text-left font-medium">Tên Gói</th>
                                  <th className="px-4 py-3 text-left font-medium">SKU / Mã</th>
                                  <th className="px-4 py-3 text-right font-medium">Giá Gốc</th>
                                  <th className="px-4 py-3 text-right font-medium">Giá Sàn</th>
                                  <th className="px-4 py-3 text-right font-medium text-primary">Giá Niêm Yết</th>
                                  <th className="px-4 py-3 text-right font-medium">Trạng Thái</th>
                                  <th className="px-4 py-3 text-right font-medium">Thao Tác</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y">
                                {currentPackages.map(pkg => (
                                  <tr key={pkg.id}>
                                    <td className="px-4 py-3 font-medium">{pkg.name}</td>
                                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{pkg.code}</td>
                                    <td className="px-4 py-3 text-right text-muted-foreground">{formatVND(pkg.baseCost)}</td>
                                    <td className="px-4 py-3 text-right font-medium text-yellow-600">{formatVND(pkg.floorPrice)}</td>
                                    <td className="px-4 py-3 text-right font-bold text-primary">{formatVND(pkg.listPrice)}</td>
                                    <td className="px-4 py-3 text-right"><StatusBadge status={pkg.status} /></td>
                                    <td className="px-4 py-3 text-right">
                                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><Settings2 className="h-4 w-4" /></Button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <div className="p-2 border-t bg-muted/30">
                            <Button 
                                variant="ghost" 
                                size="sm" 
                                className="w-full text-xs h-8"
                                onClick={() => openAddPackage(product.id)}
                            >
                              <Plus className="h-3 w-3 mr-2" /> Thêm Cấu Hình / Gói Mới
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </Card>
                );
              })
          )}
      </div>

      {/* --- ADD PRODUCT DIALOG --- */}
      <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Tạo Sản Phẩm Mới (Master Product)</DialogTitle>
            <DialogDescription>
              Định nghĩa sản phẩm gốc trước khi thêm các gói mệnh giá.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="p-name" className="text-right">Tên SP</Label>
              <Input 
                id="p-name" 
                className="col-span-3" 
                placeholder="Ví dụ: Zing Xu" 
                value={newProduct.name}
                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="p-code" className="text-right">Mã SP</Label>
              <Input 
                id="p-code" 
                className="col-span-3 font-mono uppercase" 
                placeholder="ZING-XU" 
                value={newProduct.code}
                onChange={(e) => setNewProduct({...newProduct, code: e.target.value.toUpperCase()})}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Loại</Label>
              <div className="col-span-3">
                 <Select 
                    value={newProduct.serviceType} 
                    onValueChange={(val) => setNewProduct({...newProduct, serviceType: val as any})}
                 >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="GAME_TOPUP">Nạp Game (Topup)</SelectItem>
                        <SelectItem value="GAME_CARD">Thẻ Game (Card)</SelectItem>
                        <SelectItem value="TELCO_CARD">Thẻ Điện Thoại</SelectItem>
                        <SelectItem value="SUBSCRIPTION">Gói Đăng Ký (Sub)</SelectItem>
                        <SelectItem value="SOFTWARE_KEY">Key Phần Mềm</SelectItem>
                    </SelectContent>
                 </Select>
              </div>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Chế Độ</Label>
              <div className="col-span-3">
                 <Select 
                    value={newProduct.deliveryMode} 
                    onValueChange={(val) => setNewProduct({...newProduct, deliveryMode: val as any})}
                 >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="AUTO">Tự Động (API)</SelectItem>
                        <SelectItem value="SEMI_AUTO">Bán Tự Động</SelectItem>
                        <SelectItem value="MANUAL">Thủ Công</SelectItem>
                    </SelectContent>
                 </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddProductOpen(false)}>Hủy</Button>
            <Button onClick={handleCreateProduct}><Save className="mr-2 h-4 w-4" /> Tạo Sản Phẩm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* --- ADD PACKAGE DIALOG --- */}
      <Dialog open={isAddPackageOpen} onOpenChange={setIsAddPackageOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Thêm Gói Cước / Mệnh Giá</DialogTitle>
            <DialogDescription>
              Cấu hình giá và mã SKU cho gói sản phẩm.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="pkg-name" className="text-right">Tên Gói</Label>
              <Input 
                id="pkg-name" 
                className="col-span-3" 
                placeholder="Ví dụ: Gói 100k"
                value={newPackage.name}
                onChange={(e) => setNewPackage({...newPackage, name: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="pkg-code" className="text-right">Mã SKU</Label>
              <Input 
                id="pkg-code" 
                className="col-span-3 font-mono uppercase" 
                placeholder="PKG-100" 
                value={newPackage.code}
                onChange={(e) => setNewPackage({...newPackage, code: e.target.value.toUpperCase()})}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="pkg-base" className="text-right">Giá Gốc</Label>
              <Input 
                id="pkg-base" 
                type="number"
                className="col-span-3" 
                value={newPackage.baseCost}
                onChange={(e) => setNewPackage({...newPackage, baseCost: Number(e.target.value)})}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="pkg-list" className="text-right">Giá Bán</Label>
              <Input 
                id="pkg-list" 
                type="number"
                className="col-span-3" 
                value={newPackage.listPrice}
                onChange={(e) => setNewPackage({...newPackage, listPrice: Number(e.target.value)})}
              />
            </div>
          </div>
          <DialogFooter>
             <Button variant="outline" onClick={() => setIsAddPackageOpen(false)}>Hủy</Button>
             <Button onClick={handleCreatePackage}><Package className="mr-2 h-4 w-4" /> Thêm Gói</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  )
}