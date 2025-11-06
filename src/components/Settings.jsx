import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Clock, 
  DollarSign,
  Database,
  Mail,
  Phone,
  MapPin,
  Save,
  Eye,
  EyeOff,
  Upload,
  Download,
  Trash2,
  RefreshCw
} from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [showPassword, setShowPassword] = useState(false);
  const [settings, setSettings] = useState({
    // General Settings
    clinicName: 'مركز د. أحمد قايد سالم',
    clinicPhone: '0501234567',
    clinicEmail: 'info@clinic.com',
    clinicAddress: 'الرياض، المملكة العربية السعودية',
    workingHours: {
      start: '08:00',
      end: '17:00'
    },
    
    // User Settings
    adminName: 'مدير النظام',
    adminEmail: 'admin@clinic.com',
    adminPhone: '0501234567',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    
    // Notification Settings
    emailNotifications: true,
    smsNotifications: true,
    appointmentReminders: true,
    systemAlerts: true,
    
    // Appearance Settings
    theme: 'light',
    language: 'ar',
    dateFormat: 'dd/mm/yyyy',
    timeFormat: '24h',
    
    // Appointment Settings
    appointmentDuration: 30,
    maxAppointmentsPerDay: 50,
    allowOnlineBooking: true,
    requireConfirmation: true,
    
    // Financial Settings
    currency: 'SAR',
    taxRate: 15,
    consultationFee: 200,
    followUpFee: 100,
    emergencyFee: 300,
    
    // System Settings
    autoBackup: true,
    backupFrequency: 'daily',
    dataRetention: 365,
    maintenanceMode: false
  });

  const tabs = [
    { id: 'general', name: 'عام', icon: SettingsIcon },
    { id: 'user', name: 'المستخدم', icon: User },
    { id: 'notifications', name: 'الإشعارات', icon: Bell },
    { id: 'appearance', name: 'المظهر', icon: Palette },
    { id: 'appointments', name: 'المواعيد', icon: Clock },
    { id: 'financial', name: 'المالية', icon: DollarSign },
    { id: 'system', name: 'النظام', icon: Database },
    { id: 'security', name: 'الأمان', icon: Shield }
  ];

  const handleInputChange = (section, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: typeof prev[section] === 'object' && !Array.isArray(prev[section])
        ? { ...prev[section], [field]: value }
        : { ...prev, [field]: value }
    }));
  };

  const handleSave = () => {
    // في التطبيق الحقيقي سيتم حفظ الإعدادات في Firebase
    alert('تم حفظ الإعدادات بنجاح');
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>معلومات المركز</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">اسم المركز</label>
            <input
              type="text"
              value={settings.clinicName}
              onChange={(e) => handleInputChange('clinicName', null, e.target.value)}
              className="medical-input"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف</label>
              <div className="relative">
                <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="tel"
                  value={settings.clinicPhone}
                  onChange={(e) => handleInputChange('clinicPhone', null, e.target.value)}
                  className="medical-input pr-10"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="email"
                  value={settings.clinicEmail}
                  onChange={(e) => handleInputChange('clinicEmail', null, e.target.value)}
                  className="medical-input pr-10"
                />
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">العنوان</label>
            <div className="relative">
              <MapPin className="absolute right-3 top-3 text-gray-400 w-4 h-4" />
              <textarea
                value={settings.clinicAddress}
                onChange={(e) => handleInputChange('clinicAddress', null, e.target.value)}
                rows={3}
                className="medical-input pr-10"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">بداية العمل</label>
              <input
                type="time"
                value={settings.workingHours.start}
                onChange={(e) => handleInputChange('workingHours', 'start', e.target.value)}
                className="medical-input"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">نهاية العمل</label>
              <input
                type="time"
                value={settings.workingHours.end}
                onChange={(e) => handleInputChange('workingHours', 'end', e.target.value)}
                className="medical-input"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderUserSettings = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>معلومات المستخدم</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الاسم الكامل</label>
            <input
              type="text"
              value={settings.adminName}
              onChange={(e) => handleInputChange('adminName', null, e.target.value)}
              className="medical-input"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                value={settings.adminEmail}
                onChange={(e) => handleInputChange('adminEmail', null, e.target.value)}
                className="medical-input"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف</label>
              <input
                type="tel"
                value={settings.adminPhone}
                onChange={(e) => handleInputChange('adminPhone', null, e.target.value)}
                className="medical-input"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>تغيير كلمة المرور</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">كلمة المرور الحالية</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={settings.currentPassword}
                onChange={(e) => handleInputChange('currentPassword', null, e.target.value)}
                className="medical-input pl-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">كلمة المرور الجديدة</label>
            <input
              type="password"
              value={settings.newPassword}
              onChange={(e) => handleInputChange('newPassword', null, e.target.value)}
              className="medical-input"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">تأكيد كلمة المرور</label>
            <input
              type="password"
              value={settings.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', null, e.target.value)}
              className="medical-input"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderNotificationSettings = () => (
    <Card>
      <CardHeader>
        <CardTitle>إعدادات الإشعارات</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium">إشعارات البريد الإلكتروني</h4>
            <p className="text-sm text-gray-600">تلقي الإشعارات عبر البريد الإلكتروني</p>
          </div>
          <input
            type="checkbox"
            checked={settings.emailNotifications}
            onChange={(e) => handleInputChange('emailNotifications', null, e.target.checked)}
            className="medical-checkbox"
          />
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium">إشعارات الرسائل النصية</h4>
            <p className="text-sm text-gray-600">تلقي الإشعارات عبر الرسائل النصية</p>
          </div>
          <input
            type="checkbox"
            checked={settings.smsNotifications}
            onChange={(e) => handleInputChange('smsNotifications', null, e.target.checked)}
            className="medical-checkbox"
          />
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium">تذكيرات المواعيد</h4>
            <p className="text-sm text-gray-600">إرسال تذكيرات للمرضى قبل المواعيد</p>
          </div>
          <input
            type="checkbox"
            checked={settings.appointmentReminders}
            onChange={(e) => handleInputChange('appointmentReminders', null, e.target.checked)}
            className="medical-checkbox"
          />
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium">تنبيهات النظام</h4>
            <p className="text-sm text-gray-600">تلقي تنبيهات حول حالة النظام والأخطاء</p>
          </div>
          <input
            type="checkbox"
            checked={settings.systemAlerts}
            onChange={(e) => handleInputChange('systemAlerts', null, e.target.checked)}
            className="medical-checkbox"
          />
        </div>
      </CardContent>
    </Card>
  );

  const renderFinancialSettings = () => (
    <Card>
      <CardHeader>
        <CardTitle>الإعدادات المالية</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">العملة</label>
            <select
              value={settings.currency}
              onChange={(e) => handleInputChange('currency', null, e.target.value)}
              className="medical-input"
            >
              <option value="SAR">ريال سعودي (SAR)</option>
              <option value="USD">دولار أمريكي (USD)</option>
              <option value="EUR">يورو (EUR)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">معدل الضريبة (%)</label>
            <input
              type="number"
              value={settings.taxRate}
              onChange={(e) => handleInputChange('taxRate', null, parseFloat(e.target.value))}
              className="medical-input"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">رسوم الكشف</label>
            <input
              type="number"
              value={settings.consultationFee}
              onChange={(e) => handleInputChange('consultationFee', null, parseFloat(e.target.value))}
              className="medical-input"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">رسوم المتابعة</label>
            <input
              type="number"
              value={settings.followUpFee}
              onChange={(e) => handleInputChange('followUpFee', null, parseFloat(e.target.value))}
              className="medical-input"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">رسوم الطوارئ</label>
            <input
              type="number"
              value={settings.emergencyFee}
              onChange={(e) => handleInputChange('emergencyFee', null, parseFloat(e.target.value))}
              className="medical-input"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderSystemSettings = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>النسخ الاحتياطي</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">النسخ الاحتياطي التلقائي</h4>
              <p className="text-sm text-gray-600">إنشاء نسخ احتياطية تلقائية من البيانات</p>
            </div>
            <input
              type="checkbox"
              checked={settings.autoBackup}
              onChange={(e) => handleInputChange('autoBackup', null, e.target.checked)}
              className="medical-checkbox"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">تكرار النسخ الاحتياطي</label>
            <select
              value={settings.backupFrequency}
              onChange={(e) => handleInputChange('backupFrequency', null, e.target.value)}
              className="medical-input"
            >
              <option value="daily">يومي</option>
              <option value="weekly">أسبوعي</option>
              <option value="monthly">شهري</option>
            </select>
          </div>
          
          <div className="flex gap-3">
            <Button className="medical-button-secondary">
              <Download className="w-4 h-4 ml-2" />
              تحميل نسخة احتياطية
            </Button>
            <Button className="medical-button-secondary">
              <Upload className="w-4 h-4 ml-2" />
              استعادة من نسخة احتياطية
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>إدارة البيانات</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">مدة الاحتفاظ بالبيانات (أيام)</label>
            <input
              type="number"
              value={settings.dataRetention}
              onChange={(e) => handleInputChange('dataRetention', null, parseInt(e.target.value))}
              className="medical-input"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">وضع الصيانة</h4>
              <p className="text-sm text-gray-600">تفعيل وضع الصيانة لمنع الوصول للنظام</p>
            </div>
            <input
              type="checkbox"
              checked={settings.maintenanceMode}
              onChange={(e) => handleInputChange('maintenanceMode', null, e.target.checked)}
              className="medical-checkbox"
            />
          </div>
          
          <div className="pt-4 border-t">
            <Button variant="destructive" className="w-full">
              <Trash2 className="w-4 h-4 ml-2" />
              حذف جميع البيانات (خطر!)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralSettings();
      case 'user':
        return renderUserSettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'financial':
        return renderFinancialSettings();
      case 'system':
        return renderSystemSettings();
      default:
        return (
          <Card>
            <CardContent className="p-8 text-center">
              <SettingsIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {tabs.find(t => t.id === activeTab)?.name}
              </h3>
              <p className="text-gray-600">هذا القسم قيد التطوير وسيكون متاحاً قريباً</p>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="p-6 space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">الإعدادات</h1>
          <p className="text-gray-600 mt-1">إدارة إعدادات النظام والتفضيلات</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={handleSave} className="medical-button-primary">
            <Save className="w-4 h-4 ml-2" />
            حفظ التغييرات
          </Button>
          <Button className="medical-button-secondary">
            <RefreshCw className="w-4 h-4 ml-2" />
            إعادة تعيين
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-100 text-blue-700 border border-blue-200'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default Settings;

