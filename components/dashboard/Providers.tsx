"use client"

import * as React from "react"
import { Server, Truck } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card"
import { Button } from "../ui/button"
import { providers } from "../../lib/mock-data"
import { StatusBadge, formatVND } from "../Shared"

export function Providers() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {providers.map(provider => (
        <Card key={provider.id} className={provider.status === 'UNSTABLE' ? 'border-yellow-500/50' : ''}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Kênh {provider.type}
            </CardTitle>
            <StatusBadge status={provider.status} />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                {provider.type === 'API' ? <Server className="h-5 w-5" /> : <Truck className="h-5 w-5" />}
              </div>
              <div>
                <h3 className="text-lg font-bold">{provider.name}</h3>
                <p className="text-xs text-muted-foreground">SLA (Cam kết): {provider.sla}</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Số Dư Ví:</span>
                <span className="font-bold">{formatVND(provider.balance)}</span>
              </div>
              <Button className="w-full" variant="outline">Xem Mapping Gói</Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}