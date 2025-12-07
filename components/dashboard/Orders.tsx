"use client"

import * as React from "react"
import { Filter } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card"
import { Button } from "../ui/button"
import { recentOrders } from "../../lib/mock-data"
import { CategoryIcon, StatusBadge, formatVND, getServiceName } from "../Shared"

export function Orders() {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Lịch Sử Giao Dịch</CardTitle>
            <CardDescription>Theo dõi dòng tiền và trạng thái đơn hàng chi tiết.</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Filter className="mr-2 h-4 w-4" /> Bộ Lọc</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative w-full overflow-auto rounded-md border">
          <table className="w-full caption-bottom text-sm text-left min-w-[900px]">
            <thead className="[&_tr]:border-b bg-muted/30">
              <tr className="border-b transition-colors hover:bg-muted/50">
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Mã Đơn</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Khách Hàng / Đại Lý</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Sản Phẩm</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Nguồn Cung</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Thời Gian Xử Lý</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Trạng Thái</th>
                <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Lợi Nhuận</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b transition-colors hover:bg-muted/50">
                  <td className="p-4 align-middle">
                    <div className="flex flex-col">
                      <span className="font-mono text-xs font-medium">{order.id}</span>
                      <span className="text-[10px] text-muted-foreground">{order.date}</span>
                    </div>
                  </td>
                  <td className="p-4 align-middle text-sm">{order.resellerName}</td>
                  <td className="p-4 align-middle">
                    <div className="flex items-center gap-2">
                      <CategoryIcon category={order.serviceType} />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">{order.productName}</span>
                        <span className="text-[10px] text-muted-foreground">{getServiceName(order.serviceType)}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 align-middle text-xs text-muted-foreground">{order.provider}</td>
                  <td className="p-4 align-middle text-xs font-mono">{order.executionTime}</td>
                  <td className="p-4 align-middle">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="p-4 align-middle text-right">
                    <div className="flex flex-col">
                      <span className="font-bold text-sm">{formatVND(order.amount)}</span>
                      <span className={`text-xs ${order.profit > 0 ? 'text-green-600' : 'text-red-500'}`}>
                        {order.profit > 0 ? '+' : ''}{formatVND(order.profit)}
                      </span>
                    </div>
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