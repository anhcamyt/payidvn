"use client"

import * as React from "react"
import { Plus, Zap, Sword, Ticket, Smartphone, Gamepad2, Box, Save } from "lucide-react"
import { Card, CardHeader, CardContent, CardFooter, CardTitle } from "../ui/card"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { publishers as initialPublishers, Publisher } from "../../lib/mock-data"
import { StatusBadge } from "../Shared"
import { toast } from "sonner"

export function Publishers() {
  const [publisherList, setPublisherList] = React.useState<Publisher[]>(initialPublishers)
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  
  // Form State
  const [newPublisher, setNewPublisher] = React.useState<Partial<Publisher>>({
    name: "",
    code: "",
    country: "VN",
    status: "ACTIVE",
    logoIcon: "Gamepad2",
    serviceCount: 0
  })

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Zap": return <Zap className="text-red-500" />;
      case "Sword": return <Sword className="text-red-600" />;
      case "Ticket": return <Ticket className="text-red-700" />;
      case "Smartphone": return <Smartphone className="text-green-600" />;
      case "Gamepad2": return <Gamepad2 className="text-blue-900" />;
      default: return <Box className="text-muted" />;
    }
  };

  const handleCreatePublisher = () => {
    if (!newPublisher.name || !newPublisher.code) {
      toast.error("Vui lòng điền tên và mã nhà phát hành");
      return;
    }

    const publisher: Publisher = {
      id: `PUB-${Math.floor(Math.random() * 1000)}`,
      name: newPublisher.name,
      code: newPublisher.code,
      country: newPublisher.country || "VN",
      status: (newPublisher.status as "ACTIVE" | "HIDDEN") || "ACTIVE",
      logoIcon: (newPublisher.logoIcon as any) || "Gamepad2",
      serviceCount: 0
    };

    setPublisherList([...publisherList, publisher]);
    setIsDialogOpen(false);
    toast.success("Đã thêm nhà phát hành mới", {
      description: `${publisher.name} đã sẵn sàng cấu hình dịch vụ.`
    });

    // Reset form
    setNewPublisher({
      name: "",
      code: "",
      country: "VN",
      status: "ACTIVE",
      logoIcon: "Gamepad2",
      serviceCount: 0
    });
  };

  return (
    <>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {publisherList.map(pub => {
          return (
            <Card key={pub.id} className="hover:shadow-md transition-shadow cursor-pointer relative group">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <StatusBadge status={pub.status} />
                <span className="text-xs text-muted-foreground">{pub.country}</span>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <div className="h-16 w-16 rounded-2xl bg-secondary/50 flex items-center justify-center transition-transform group-hover:scale-110">
                  {getIcon(pub.logoIcon)}
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-lg">{pub.name}</h3>
                  <p className="text-xs text-muted-foreground uppercase">{pub.code}</p>
                </div>
              </CardContent>
              <CardFooter className="border-t bg-muted/20 p-3">
                <div className="w-full flex justify-between text-xs font-medium">
                  <span>Dịch vụ:</span>
                  <span>{pub.serviceCount}</span>
                </div>
              </CardFooter>
            </Card>
          );
        })}
        
        <Card 
          className="flex flex-col items-center justify-center border-dashed border-2 shadow-none hover:bg-muted/50 cursor-pointer text-muted-foreground hover:text-primary transition-colors min-h-[200px]"
          onClick={() => setIsDialogOpen(true)}
        >
          <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-3">
             <Plus className="h-6 w-6" />
          </div>
          <span className="font-medium text-sm">Thêm Nhà Phát Hành</span>
        </Card>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Thêm Nhà Phát Hành</DialogTitle>
            <DialogDescription>
              Tạo đối tác phát hành game hoặc dịch vụ mới vào hệ thống.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Tên NPH
              </Label>
              <Input
                id="name"
                value={newPublisher.name}
                onChange={(e) => setNewPublisher({...newPublisher, name: e.target.value})}
                placeholder="Ví dụ: Riot Games"
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="code" className="text-right">
                Mã Code
              </Label>
              <Input
                id="code"
                value={newPublisher.code}
                onChange={(e) => setNewPublisher({...newPublisher, code: e.target.value.toUpperCase()})}
                placeholder="RIOT"
                className="col-span-3 font-mono uppercase"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Quốc Gia</Label>
              <div className="col-span-3">
                <Select 
                  value={newPublisher.country} 
                  onValueChange={(val) => setNewPublisher({...newPublisher, country: val})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn quốc gia" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="VN">Vietnam (VN)</SelectItem>
                    <SelectItem value="US">United States (US)</SelectItem>
                    <SelectItem value="GLOBAL">Global</SelectItem>
                    <SelectItem value="CN">China (CN)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Icon</Label>
              <div className="col-span-3">
                <Select 
                  value={newPublisher.logoIcon} 
                  onValueChange={(val) => setNewPublisher({...newPublisher, logoIcon: val as any})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn biểu tượng" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Zap">Zap (Tia chớp)</SelectItem>
                    <SelectItem value="Sword">Sword (Kiếm)</SelectItem>
                    <SelectItem value="Ticket">Ticket (Vé)</SelectItem>
                    <SelectItem value="Smartphone">Smartphone (Điện thoại)</SelectItem>
                    <SelectItem value="Gamepad2">Gamepad (Tay cầm)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Trạng Thái</Label>
              <div className="col-span-3">
                <Select 
                  value={newPublisher.status} 
                  onValueChange={(val) => setNewPublisher({...newPublisher, status: val as any})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Trạng thái" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIVE">Hoạt Động</SelectItem>
                    <SelectItem value="HIDDEN">Tạm Ẩn</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Hủy</Button>
            <Button onClick={handleCreatePublisher}>
              <Save className="mr-2 h-4 w-4" /> Lưu Lại
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}