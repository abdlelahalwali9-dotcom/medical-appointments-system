import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  Clock, 
  User, 
  UserCheck, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';

const Appointments = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [viewMode, setViewMode] = useState('day'); // day, week, month
  const [searchTerm, setSearchTerm] = useState('');

  // Dummy data - في التطبيق الحقيقي سيتم جلبها من Firebase
  const appointments = [
    {
      id: 1,
      patient: 'أحمد محمد علي',
      doctor: 'د. سارة أحمد',
      time: '09:00',
      duration: 30,
      status: 'scheduled',
      type: 'كشف عام',
      phone: '0501234567',
      notes: 'مراجعة دورية'
    },
    {
      id: 2,
      patient: 'فاطمة عبدالله',
      doctor: 'د. محمد حسن',
      time: '09:30',
      duration: 45,
      status: 'waiting',
      type: 'استشارة',
      phone: '0507654321',
      notes: 'شكوى من آلام الظهر'
    },
    {
      id: 3,
      patient: 'عبدالله سالم',
      doctor: 'د. نور الدين',
      time: '10:00',
      duration: 30,
      status: 'completed',
      type: 'متابعة',
      phone: '0509876543',
      notes: 'متابعة العلاج'
    },
    {
      id: 4,
      patient: 'مريم أحمد',
      doctor: 'د. سارة أحمد',
      time: '10:30',
      duration: 30,
      status: 'cancelled',
      type: 'كشف عام',
      phone: '0502468135',
      notes: 'ألغي بطلب المريض'
    },
    {
      id: 5,
      patient: 'خالد محمود',
      doctor: 'د. محمد حسن',
      time: '11:00',
      duration: 60,
      status: 'scheduled',
      type: 'عملية صغيرة',
      phone: '0508642097',
      notes: 'إزالة خياطة'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'waiting': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'scheduled': return 'مجدول';
      case 'waiting': return 'في الانتظار';
      case 'completed': return 'مكتمل';
      case 'cancelled': return 'ملغي';
      default: return 'غير محدد';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'scheduled': return <Calendar className="w-4 h-4" />;
      case 'waiting': return <Clock className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const filteredAppointments = appointments.filter(appointment =>
    appointment.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.phone.includes(searchTerm)
  );

  return (
    <div className="p-6 space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">إدارة المواعيد</h1>
          <p className="text-gray-600 mt-1">إدارة وتنظيم مواعيد المرضى</p>
        </div>
        <div className="flex gap-3">
          <Button className="medical-button-primary">
            <Plus className="w-4 h-4 ml-2" />
            موعد جديد
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="البحث عن مريض أو طبيب أو رقم هاتف..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="medical-input pr-10"
          />
        </div>

        {/* Date Picker */}
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-500" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="medical-input"
          />
        </div>

        {/* View Mode */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          {['day', 'week', 'month'].map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1 rounded-md text-sm transition-colors ${
                viewMode === mode
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {mode === 'day' ? 'يومي' : mode === 'week' ? 'أسبوعي' : 'شهري'}
            </button>
          ))}
        </div>

        <Button variant="outline">
          <Filter className="w-4 h-4 ml-2" />
          فلترة
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">مجدول</p>
                <p className="text-2xl font-bold text-blue-900">
                  {appointments.filter(a => a.status === 'scheduled').length}
                </p>
              </div>
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600">في الانتظار</p>
                <p className="text-2xl font-bold text-yellow-900">
                  {appointments.filter(a => a.status === 'waiting').length}
                </p>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">مكتمل</p>
                <p className="text-2xl font-bold text-green-900">
                  {appointments.filter(a => a.status === 'completed').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600">ملغي</p>
                <p className="text-2xl font-bold text-red-900">
                  {appointments.filter(a => a.status === 'cancelled').length}
                </p>
              </div>
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Appointments List */}
      <Card className="medical-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">
            مواعيد اليوم ({filteredAppointments.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-4 space-x-reverse flex-1">
                  {/* Status Icon */}
                  <div className={`p-2 rounded-full ${getStatusColor(appointment.status)}`}>
                    {getStatusIcon(appointment.status)}
                  </div>

                  {/* Appointment Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="font-semibold text-gray-900">{appointment.patient}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(appointment.status)}`}>
                        {getStatusText(appointment.status)}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <UserCheck className="w-4 h-4" />
                        {appointment.doctor}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {appointment.time} ({appointment.duration} دقيقة)
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {appointment.type}
                      </div>
                    </div>
                    {appointment.notes && (
                      <p className="text-sm text-gray-500 mt-1">{appointment.notes}</p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            {filteredAppointments.length === 0 && (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">لا توجد مواعيد تطابق البحث</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Appointments;

