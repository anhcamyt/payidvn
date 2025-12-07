
"use client"

import * as React from "react"
import { 
  Mail, MessageSquare, Webhook, Zap, Search, 
  Plus, Settings, AlertCircle, CheckCircle2, 
  Clock, Server, Smartphone, Activity, Terminal,
  History, BarChart3, XCircle, Copy
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Badge } from "../ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog"
import { formatVND } from "../Shared"
import { toast } from "sonner"

// --- Mock Data for Digital Delivery ---

const deliveryLogs = [
  { id: "DLV-9901", orderId: "ORD-9821", recipient: "nguyenvana@gmail.com", product: "Garena Shell - 200", channel: "EMAIL", provider: "SendGrid", status: "DELIVERED", latency: "1.2s", timestamp: "10:30:45 Hôm nay" },
  { id: "DLV-9902", orderId: "ORD-9822", recipient: "0988xxxxxx", product: "Mã thẻ Viettel 50k", channel: "SMS", provider: "eSMS Gateway", status: "SENT", latency: "2.5s", timestamp: "10:28:12 Hôm nay" },
  { id: "DLV-9903", orderId: "ORD-9823", recipient: "https://shop-acc.vn/api/callback", product: "API: Topup FreeFire", channel: "WEBHOOK", provider: "System Hook", status: "FAILED", latency: "30s", timestamp: "10:15:00 Hôm nay" },
  { id: "DLV-9904", orderId: "ORD-9824", recipient: "@user_telegram_id", product: "Noti: Đơn hàng mới", channel: "TELEGRAM", provider: "TeleBot V1", status: "DELIVERED", latency: "0.5s", timestamp: "09:55:22 Hôm nay" },
  { id: "DLV-9905", orderId: "ORD-9825", recipient: "customer@outlook.com", product: "Netflix Premium Account", channel: "EMAIL", provider: "Amazon SES", status: "BOUNCED", latency: "1.8s", timestamp: "09:40:10 Hôm nay" },
  { id: "DLV-9906", orderId: "ORD-9826", recipient: "System In-App", product: "Gem/Coin In-game", channel: "DIRECT", provider: "Internal DB", status: "DELIVERED", latency: "0.1s", timestamp: "09:30:05 Hôm nay" },
]

const deliveryGateways = [
  { name: "SendGrid Email", type: "Email Service", successRate: "99.8%", status: "CONNECTED", icon: Mail, latency: "Low" },
  { name: "eSMS Vietnam", type: "SMS Gateway", successRate: "95.0%", status: "CONNECTED", icon: Smartphone, latency: "Medium" },
  { name: "Partner API Webhook", type: "Callback", successRate: "92.4%", status: "UNSTABLE", icon: Webhook, latency: "High" },
  { name: "Telegram Bot", type: "Notification", successRate: "99.9%", status: "CONNECTED", icon: MessageSquare, latency: "Instant" },
  { name: "Direct Injection", type: "Database", successRate: "100%", status: "CONNECTED", icon: Zap, latency: "Instant" },
]

export function Shipping() {
  const [selectedLog, setSelectedLog] = React.useState<typeof deliveryLogs[0] | null>(null)
  const [detailsOpen, setDetailsOpen] = React.useState(false)

  const handleRowClick = (log: typeof deliveryLogs[0]) => {
    setSelectedLog(log)
    setDetailsOpen(true)
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success("Đã sao chép vào clipboard")
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "DELIVERED": return <Badge variant="success" className="bg-green-100 text-green-800 border-green-200 hover:bg-green-200"><CheckCircle2 className="w-3 h-3 mr-1" /> Đã Nhận</Badge>
      case "SENT": return <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50"><Server className="w-3 h-3 mr-1" /> Đã Gửi</Badge>
      case "FAILED": return <Badge variant="destructive" className="bg-red-100 text-red-800 border-red-200 hover:bg-red-200"><XCircle className="w-3 h-3 mr-1" /> Lỗi</Badge>
      case "BOUNCED": return <Badge variant="destructive" className="bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-200"><AlertCircle className="w-3 h-3 mr-1" /> Bị Chặn</Badge>
      default: return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getChannelIcon = (channel: string) => {
    switch(channel) {
      case "EMAIL": return <Mail className="h-4 w-4 text-blue-500" />;
      case "SMS": return <Smartphone className="h-4 w-4 text-green-500" />;
      case "WEBHOOK": return <Webhook className="h-4 w-4 text-purple-500" />;
      case "TELEGRAM": return <MessageSquare className="h-4 w-4 text-sky-500" />;
      case "DIRECT": return <Zap className="h-4 w-4 text-yellow-500" />;
      default: return <Activity className="h-4 w-4 text-muted-foreground" />;
    }
  }

  return (
    <div className="space-y-4">
      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lượt Gửi Hôm Nay</CardTitle>
            <Zap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45,231</div>
            <p className="text-xs text-muted-foreground">Email, SMS & API Calls</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tỷ Lệ Thành Công</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.4%</div>
            <p className="text-xs text-muted-foreground">Cao hơn trung bình 0.2%</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Độ Trễ Trung Bình</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0.8s</div>
            <p className="text-xs text-muted-foreground">Tốc độ xử lý realtime</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lỗi & Chặn (Bounce)</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Sai email hoặc timeout</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Main Delivery Log List */}
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <CardTitle>Lịch Sử Phân Phối Số</CardTitle>
                <CardDescription>Theo dõi trạng thái gửi mã thẻ, key game và webhook.</CardDescription>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-none">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input className="pl-8 h-9 w-full sm:w-[200px]" placeholder="Email, SĐT, Order ID..." />
                </div>
                <Button size="sm"><History className="mr-2 h-4 w-4" /> Logs</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative w-full overflow-auto rounded-md border">
              <table className="w-full caption-bottom text-sm text-left min-w-[700px]">
                <thead className="[&_tr]:border-b bg-muted/30">
                  <tr className="border-b transition-colors hover:bg-muted/50">
                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Mã Giao Dịch</th>
                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Người Nhận / Endpoint</th>
                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Kênh Gửi</th>
                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Sản Phẩm</th>
                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Trạng Thái</th>
                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Độ Trễ</th>
                  </tr>
                </thead>
                <tbody>
                  {deliveryLogs.map((log) => (
                    <tr 
                      key={log.id} 
                      className="border-b transition-colors hover:bg-muted/50 cursor-pointer group"
                      onClick={() => handleRowClick(log)}
                    >
                      <td className="p-4 align-middle font-medium">
                        <div className="flex flex-col">
                           <span className="text-primary hover:underline font-mono">{log.id}</span>
                           <span className="text-[10px] text-muted-foreground">{log.timestamp}</span>
                        </div>
                      </td>
                      <td className="p-4 align-middle">
                        <div className="flex flex-col max-w-[180px]">
                            <span className="font-medium truncate" title={log.recipient}>{log.recipient}</span>
                            <span className="text-xs text-muted-foreground">{log.orderId}</span>
                        </div>
                      </td>
                      <td className="p-4 align-middle">
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded-full bg-secondary">
                              {getChannelIcon(log.channel)}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-bold">{log.channel}</span>
                                <span className="text-[10px] text-muted-foreground">{log.provider}</span>
                            </div>
                        </div>
                      </td>
                      <td className="p-4 align-middle text-sm">{log.product}</td>
                      <td className="p-4 align-middle">{getStatusBadge(log.status)}</td>
                      <td className="p-4 align-middle text-xs font-mono text-right">{log.latency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Gateways & Config */}
        <div className="space-y-4">
            {/* Gateway Status */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">Trạng Thái Cổng Gửi</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                    {deliveryGateways.map((gw, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-3">
                                <div className={`h-2 w-2 rounded-full ${gw.status === 'CONNECTED' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                                <div className="h-8 w-8 rounded-md bg-secondary flex items-center justify-center">
                                    <gw.icon className="h-4 w-4" />
                                </div>
                                <div>
                                    <div className="font-medium text-sm">{gw.name}</div>
                                    <div className="text-[10px] text-muted-foreground">{gw.type} • {gw.successRate} OK</div>
                                </div>
                            </div>
                            <div className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">{gw.latency}</div>
                        </div>
                    ))}
                    <Button variant="outline" className="w-full mt-2"><Plus className="mr-2 h-4 w-4" /> Thêm Cổng Mới</Button>
                </CardContent>
            </Card>

            {/* Config Rules */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">Quy Tắc Điều Hướng (Routing)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm p-2 border rounded bg-muted/20">
                        <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span>Ưu tiên Email</span>
                        </div>
                        <Badge variant="outline">Mặc định</Badge>
                    </div>
                     <div className="flex items-center justify-between text-sm p-2 border rounded bg-muted/20">
                        <div className="flex items-center gap-2">
                            <History className="h-4 w-4 text-muted-foreground" />
                            <span>Retry API (3 lần)</span>
                        </div>
                        <Badge variant="outline">Bật</Badge>
                    </div>
                     <div className="flex items-center justify-between text-sm p-2 border rounded bg-muted/20">
                        <div className="flex items-center gap-2">
                            <AlertCircle className="h-4 w-4 text-muted-foreground" />
                            <span>Failover sang SMS</span>
                        </div>
                        <Badge variant="secondary">Khi Email lỗi</Badge>
                    </div>
                    <Button className="w-full">Cấu Hình Nâng Cao</Button>
                </CardContent>
            </Card>
        </div>
      </div>

      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="sm:max-w-[650px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-primary" />
              Chi tiết nhật ký gửi tin
            </DialogTitle>
            <DialogDescription>
              Log kỹ thuật và nội dung phản hồi từ hệ thống phân phối.
            </DialogDescription>
          </DialogHeader>
          
          {selectedLog && (
            <div className="space-y-4 py-2">
              <div className="flex items-center justify-between rounded-lg border p-4 bg-muted/40">
                <div className="space-y-1">
                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Trạng Thái Gửi</div>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(selectedLog.status)}
                      <span className="text-sm text-muted-foreground px-2 border-l">Provider: <b>{selectedLog.provider}</b></span>
                    </div>
                </div>
                <div className="text-right space-y-1">
                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Thời gian</div>
                    <div className="font-mono text-sm font-bold">{selectedLog.timestamp}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-3 border rounded-md">
                    <label className="text-xs text-muted-foreground mb-1 block">Log ID</label>
                    <div className="flex items-center justify-between font-mono">
                        {selectedLog.id} 
                        <Copy className="h-3 w-3 cursor-pointer hover:text-primary" onClick={() => handleCopy(selectedLog.id)} />
                    </div>
                </div>
                <div className="p-3 border rounded-md">
                    <label className="text-xs text-muted-foreground mb-1 block">Đơn Hàng Gốc</label>
                    <div className="flex items-center justify-between font-mono">
                        {selectedLog.orderId}
                        <Copy className="h-3 w-3 cursor-pointer hover:text-primary" onClick={() => handleCopy(selectedLog.orderId)} />
                    </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Người Nhận / Endpoint</label>
                <div className="flex gap-2">
                    <Input readOnly value={selectedLog.recipient} className="font-mono text-xs bg-muted/50" />
                    <Button size="icon" variant="outline" onClick={() => handleCopy(selectedLog.recipient)}>
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
              </div>

              <div className="space-y-2">
                 <label className="text-sm font-medium">Nội Dung Response (Giả lập)</label>
                 <div className="bg-black/90 text-green-400 p-4 rounded-md font-mono text-xs overflow-x-auto">
                    <p>{`{`}</p>
                    <p className="pl-4">{`"status": "${selectedLog.status}",`}</p>
                    <p className="pl-4">{`"message": "Sent via ${selectedLog.provider}",`}</p>
                    <p className="pl-4">{`"latency": "${selectedLog.latency}",`}</p>
                    <p className="pl-4">{`"message_id": "MSG-${Math.random().toString(36).substr(2, 9)}"`}</p>
                    <p>{`}`}</p>
                 </div>
              </div>

            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setDetailsOpen(false)}>Đóng</Button>
            <Button variant="destructive">Gửi Lại (Resend)</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
