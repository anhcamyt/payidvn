
"use client"

import * as React from "react"
import { Settings, Save, Mail, Code, MessageSquare, Info, Server, Shield } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../ui/card"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Textarea } from "../ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { serviceDefinitions, ServiceDefinition, ServiceType } from "../../lib/mock-data"
import { CategoryIcon, getServiceName } from "../Shared"
import { toast } from "sonner"

export function ServiceTypes() {
  const [services, setServices] = React.useState<ServiceDefinition[]>(serviceDefinitions)
  const [selectedService, setSelectedService] = React.useState<ServiceDefinition | null>(null)
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState<"INFO" | "COMM" | "API">("INFO")

  // Form State for Editing
  const [formData, setFormData] = React.useState<ServiceDefinition | null>(null)

  const handleEdit = (service: ServiceDefinition) => {
    setSelectedService(service)
    setFormData({ ...service }) // Clone deep enough for this level, but be careful with nested objects if editing deeply
    setIsDialogOpen(true)
    setActiveTab("INFO")
  }

  const handleSave = () => {
    if (!formData || !selectedService) return;

    // In a real app, validation goes here
    const updatedServices = services.map(s => 
      s.code === selectedService.code ? formData : s
    );
    
    setServices(updatedServices);
    setIsDialogOpen(false);
    toast.success("Đã lưu cấu hình dịch vụ", {
      description: `Cập nhật thành công cho ${formData.name}`
    });
  }

  const updateCommunication = (field: keyof ServiceDefinition['communication'], value: string) => {
    if (!formData) return;
    setFormData({
      ...formData,
      communication: {
        ...formData.communication,
        [field]: value
      }
    });
  }

  const updateApiConfig = (field: keyof ServiceDefinition['apiConfig'], value: string) => {
    if (!formData) return;
    setFormData({
      ...formData,
      apiConfig: {
        ...formData.apiConfig,
        [field]: value
      }
    });
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map(service => (
        <Card key={service.code} className="flex flex-col hover:border-primary/50 transition-colors">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center">
                <CategoryIcon category={service.code} />
              </div>
              <Button variant="ghost" size="icon" onClick={() => handleEdit(service)}>
                <Settings className="h-4 w-4" />
              </Button>
            </div>
            <CardTitle className="mt-4">{service.name}</CardTitle>
            <CardDescription className="line-clamp-2 min-h-[40px]">
              {service.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/30 p-2 rounded">
              <Mail className="h-4 w-4" />
              <span className="truncate">Template: {service.communication.emailSubject}</span>
            </div>
             <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/30 p-2 rounded">
              <Server className="h-4 w-4" />
              <span className="truncate">API: {service.apiConfig.method} {service.apiConfig.endpointUrl}</span>
            </div>
          </CardContent>
          <CardFooter>
             <div className="w-full flex justify-between text-xs font-mono text-muted-foreground">
                <span>CODE: {service.code}</span>
                <span>AUTH: {service.apiConfig.authType}</span>
             </div>
          </CardFooter>
        </Card>
      ))}

      {/* --- EDIT DIALOG --- */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[800px] h-[90vh] sm:h-auto overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-primary" />
              Cấu Hình Dịch Vụ: {selectedService?.name}
            </DialogTitle>
            <DialogDescription>
              Định nghĩa hành vi, mẫu thông báo và kết nối API cho loại dịch vụ này.
            </DialogDescription>
          </DialogHeader>

          {formData && (
            <div className="flex flex-col md:flex-row gap-6 py-4">
              {/* Sidebar Navigation inside Modal */}
              <div className="w-full md:w-[200px] flex flex-col gap-1">
                <Button 
                  variant={activeTab === 'INFO' ? 'secondary' : 'ghost'} 
                  className="justify-start" 
                  onClick={() => setActiveTab('INFO')}
                >
                  <Info className="mr-2 h-4 w-4" /> Thông Tin Chung
                </Button>
                <Button 
                  variant={activeTab === 'COMM' ? 'secondary' : 'ghost'} 
                  className="justify-start" 
                  onClick={() => setActiveTab('COMM')}
                >
                  <MessageSquare className="mr-2 h-4 w-4" /> Giao Tiếp Khách
                </Button>
                <Button 
                  variant={activeTab === 'API' ? 'secondary' : 'ghost'} 
                  className="justify-start" 
                  onClick={() => setActiveTab('API')}
                >
                  <Code className="mr-2 h-4 w-4" /> Cấu Hình API
                </Button>
              </div>

              {/* Tab Content */}
              <div className="flex-1 space-y-4 min-h-[400px]">
                
                {activeTab === 'INFO' && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="grid w-full gap-2">
                      <Label>Tên Loại Dịch Vụ</Label>
                      <Input 
                        value={formData.name} 
                        onChange={(e) => setFormData({...formData, name: e.target.value})} 
                      />
                    </div>
                    <div className="grid w-full gap-2">
                      <Label>Mã Hệ Thống (Immutable)</Label>
                      <Input value={formData.code} disabled className="bg-muted font-mono" />
                    </div>
                    <div className="grid w-full gap-2">
                      <Label>Mô Tả</Label>
                      <Textarea 
                        value={formData.description} 
                        onChange={(e) => setFormData({...formData, description: e.target.value})} 
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'COMM' && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="grid w-full gap-2">
                      <Label>Tiêu Đề Email</Label>
                      <Input 
                        value={formData.communication.emailSubject} 
                        onChange={(e) => updateCommunication('emailSubject', e.target.value)} 
                      />
                      <p className="text-[10px] text-muted-foreground">Biến: {'{ORDER_ID}'}, {'{PRODUCT_NAME}'}</p>
                    </div>
                    
                    <div className="grid w-full gap-2">
                      <Label>Mẫu Nội Dung Email</Label>
                      <Textarea 
                        className="font-mono text-xs min-h-[120px]" 
                        value={formData.communication.emailTemplate} 
                        onChange={(e) => updateCommunication('emailTemplate', e.target.value)}
                      />
                      <p className="text-[10px] text-muted-foreground">Hỗ trợ Markdown. Biến: {'{CUSTOMER_NAME}'}, {'{SERIAL}'}, {'{PIN_CODE}'}...</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="grid w-full gap-2">
                        <Label>Mẫu SMS</Label>
                        <Textarea 
                          className="font-mono text-xs" 
                          value={formData.communication.smsTemplate} 
                          onChange={(e) => updateCommunication('smsTemplate', e.target.value)}
                        />
                       </div>
                       <div className="grid w-full gap-2">
                        <Label>Ghi Chú Hỗ Trợ (Admin)</Label>
                        <Textarea 
                          className="text-xs" 
                          value={formData.communication.supportNote} 
                          onChange={(e) => updateCommunication('supportNote', e.target.value)}
                        />
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === 'API' && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                     <div className="flex gap-4">
                        <div className="w-1/3 space-y-2">
                             <Label>Phương Thức</Label>
                             <Select 
                                value={formData.apiConfig.method}
                                onValueChange={(val: any) => updateApiConfig('method', val)}
                             >
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="POST">POST</SelectItem>
                                    <SelectItem value="GET">GET</SelectItem>
                                    <SelectItem value="PUT">PUT</SelectItem>
                                </SelectContent>
                             </Select>
                        </div>
                        <div className="flex-1 space-y-2">
                             <Label>Endpoint URL</Label>
                             <Input 
                                className="font-mono" 
                                value={formData.apiConfig.endpointUrl} 
                                onChange={(e) => updateApiConfig('endpointUrl', e.target.value)}
                             />
                        </div>
                     </div>

                     <div className="grid w-full gap-2">
                        <Label>Loại Xác Thực</Label>
                         <Select 
                                value={formData.apiConfig.authType}
                                onValueChange={(val: any) => updateApiConfig('authType', val)}
                             >
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="BEARER">Bearer Token</SelectItem>
                                    <SelectItem value="API_KEY">API Key (Header)</SelectItem>
                                    <SelectItem value="BASIC">Basic Auth</SelectItem>
                                </SelectContent>
                             </Select>
                     </div>

                     <div className="grid w-full gap-2">
                        <Label>Cấu Hình Headers (JSON)</Label>
                        <Textarea 
                          className="font-mono text-xs bg-slate-950 text-green-400 border-slate-800"
                          value={formData.apiConfig.headers} 
                          onChange={(e) => updateApiConfig('headers', e.target.value)}
                        />
                     </div>

                     <div className="grid w-full gap-2">
                        <Label>Body Template (JSON)</Label>
                        <Textarea 
                          className="font-mono text-xs bg-slate-950 text-green-400 border-slate-800 min-h-[120px]"
                          value={formData.apiConfig.bodyTemplate} 
                          onChange={(e) => updateApiConfig('bodyTemplate', e.target.value)}
                        />
                        <p className="text-[10px] text-muted-foreground">Map các trường input từ sản phẩm vào JSON body.</p>
                     </div>
                  </div>
                )}
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Đóng</Button>
            <Button onClick={handleSave}><Save className="mr-2 h-4 w-4" /> Lưu Cấu Hình</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
