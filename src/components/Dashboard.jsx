import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  Users, 
  DollarSign, 
  Clock, 
  UserPlus, 
  CalendarPlus,
  Activity,
  TrendingUp
} from 'lucide-react';

const Dashboard = () => {
  // Dummy data - في التطبيق الحقيقي سيتم جلبها من Firebase
  const stats = {
    todayAppointments: 24,
    todayRevenue: 4800,
    activePatients: 156,
    waitingPatients: 8
  };

  const upcomingAppointments = [
    { id: 1, patient: 'أحمد محمد', doctor: 'د. سارة أحمد', time: '10:00', status: 'مجدول' },
    { id: 2, patient: 'فاطمة علي', doctor: 'د. محمد حسن', time: '10:30', status: 'في الانتظار' },
    { id: 3, patient: 'عبدالله سالم', doctor: 'د. نور الدين', time: '11:00', status: 'مجدول' },
  ];

  return (
    <div className="p-6 space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">لوحة التحكم</h1>
          <p className="text-gray-600 mt-1">مرحباً بك في نظام إدارة المواعيد الطبية</p>
        </div>
        <div className="flex gap-3">
          <Button className="medical-button-primary">
            <UserPlus className="w-4 h-4 ml-2" />
            مريض جديد
          </Button>
          <Button className="medical-button-secondary">
            <CalendarPlus className="w-4 h-4 ml-2" />
            موعد جديد
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="medical-stat-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-blue-700">
              مواعيد اليوم
            </CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{stats.todayAppointments}</div>
            <p className="text-xs text-blue-600 mt-1">
              <TrendingUp className="w-3 h-3 inline ml-1" />
              +12% من الأمس
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-700">
              إيرادات اليوم
            </CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{stats.todayRevenue.toLocaleString()} ر.س</div>
            <p className="text-xs text-green-600 mt-1">
              <TrendingUp className="w-3 h-3 inline ml-1" />
              +8% من الأمس
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700">
              المرضى النشطين
            </CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900">{stats.activePatients}</div>
            <p className="text-xs text-purple-600 mt-1">
              <Activity className="w-3 h-3 inline ml-1" />
              نشط هذا الشهر
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-amber-50 to-amber-100 border-amber-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-amber-700">
              قائمة الانتظار
            </CardTitle>
            <Clock className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-900">{stats.waitingPatients}</div>
            <p className="text-xs text-amber-600 mt-1">
              <Clock className="w-3 h-3 inline ml-1" />
              متوسط الانتظار: 15 دقيقة
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="medical-card">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              المواعيد القادمة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{appointment.patient}</p>
                      <p className="text-sm text-gray-600">{appointment.doctor}</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-gray-900">{appointment.time}</p>
                    <span className={`status-${appointment.status === 'مجدول' ? 'scheduled' : 'waiting'}`}>
                      {appointment.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              عرض جميع المواعيد
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="medical-card">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">
              إجراءات سريعة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button className="w-full justify-start medical-button-primary">
                <UserPlus className="w-4 h-4 ml-2" />
                إضافة مريض جديد
              </Button>
              <Button className="w-full justify-start medical-button-secondary">
                <CalendarPlus className="w-4 h-4 ml-2" />
                حجز موعد جديد
              </Button>
              <Button className="w-full justify-start medical-button-secondary">
                <Users className="w-4 h-4 ml-2" />
                إدارة قائمة الانتظار
              </Button>
              <Button className="w-full justify-start medical-button-secondary">
                <Activity className="w-4 h-4 ml-2" />
                عرض التقارير
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Search */}
      <Card className="medical-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">
            البحث السريع
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="البحث عن مريض بالاسم أو رقم الهاتف..."
              className="medical-input flex-1"
            />
            <Button className="medical-button-primary">
              بحث
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;

