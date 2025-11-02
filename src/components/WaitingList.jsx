import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Clock, 
  User, 
  UserCheck, 
  ArrowUp, 
  ArrowDown, 
  CheckCircle, 
  XCircle,
  Phone,
  AlertCircle,
  Timer,
  Users
} from 'lucide-react';

const WaitingList = () => {
  const [waitingPatients, setWaitingPatients] = useState([
    {
      id: 1,
      name: 'أحمد محمد علي',
      phone: '0501234567',
      doctor: 'د. سارة أحمد',
      appointmentTime: '09:00',
      arrivalTime: '08:45',
      waitingTime: 15,
      priority: 'normal',
      type: 'كشف عام',
      status: 'waiting'
    },
    {
      id: 2,
      name: 'فاطمة عبدالله',
      phone: '0507654321',
      doctor: 'د. محمد حسن',
      appointmentTime: '09:30',
      arrivalTime: '09:15',
      waitingTime: 30,
      priority: 'urgent',
      type: 'استشارة طارئة',
      status: 'waiting'
    },
    {
      id: 3,
      name: 'عبدالله سالم',
      phone: '0509876543',
      doctor: 'د. نور الدين',
      appointmentTime: '10:00',
      arrivalTime: '09:50',
      waitingTime: 25,
      priority: 'normal',
      type: 'متابعة',
      status: 'waiting'
    },
    {
      id: 4,
      name: 'مريم أحمد',
      phone: '0502468135',
      doctor: 'د. سارة أحمد',
      appointmentTime: '10:30',
      arrivalTime: '10:20',
      waitingTime: 5,
      priority: 'normal',
      type: 'كشف عام',
      status: 'waiting'
    },
    {
      id: 5,
      name: 'خالد محمود',
      phone: '0508642097',
      doctor: 'د. محمد حسن',
      appointmentTime: '11:00',
      arrivalTime: '10:45',
      waitingTime: 10,
      priority: 'high',
      type: 'عملية صغيرة',
      status: 'waiting'
    }
  ]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'normal': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'urgent': return 'طارئ';
      case 'high': return 'عالي';
      case 'normal': return 'عادي';
      default: return 'غير محدد';
    }
  };

  const getWaitingTimeColor = (waitingTime) => {
    if (waitingTime > 30) return 'text-red-600';
    if (waitingTime > 15) return 'text-orange-600';
    return 'text-green-600';
  };

  const movePatientUp = (id) => {
    setWaitingPatients(prev => {
      const index = prev.findIndex(p => p.id === id);
      if (index > 0) {
        const newList = [...prev];
        [newList[index], newList[index - 1]] = [newList[index - 1], newList[index]];
        return newList;
      }
      return prev;
    });
  };

  const movePatientDown = (id) => {
    setWaitingPatients(prev => {
      const index = prev.findIndex(p => p.id === id);
      if (index < prev.length - 1) {
        const newList = [...prev];
        [newList[index], newList[index + 1]] = [newList[index + 1], newList[index]];
        return newList;
      }
      return prev;
    });
  };

  const callPatient = (id) => {
    setWaitingPatients(prev => 
      prev.map(p => p.id === id ? { ...p, status: 'called' } : p)
    );
  };

  const removeFromQueue = (id) => {
    setWaitingPatients(prev => prev.filter(p => p.id !== id));
  };

  const averageWaitingTime = waitingPatients.length > 0 
    ? Math.round(waitingPatients.reduce((sum, p) => sum + p.waitingTime, 0) / waitingPatients.length)
    : 0;

  return (
    <div className="p-6 space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">قائمة الانتظار</h1>
          <p className="text-gray-600 mt-1">إدارة قائمة انتظار المرضى وأولويات الدخول</p>
        </div>
        <div className="flex gap-3">
          <Button className="medical-button-secondary">
            <Phone className="w-4 h-4 ml-2" />
            استدعاء التالي
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">في الانتظار</p>
                <p className="text-2xl font-bold text-blue-900">{waitingPatients.length}</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600">متوسط الانتظار</p>
                <p className="text-2xl font-bold text-orange-900">{averageWaitingTime} دقيقة</p>
              </div>
              <Timer className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600">حالات طارئة</p>
                <p className="text-2xl font-bold text-red-900">
                  {waitingPatients.filter(p => p.priority === 'urgent').length}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">تم الاستدعاء</p>
                <p className="text-2xl font-bold text-green-900">
                  {waitingPatients.filter(p => p.status === 'called').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Waiting Queue */}
      <Card className="medical-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">
            قائمة الانتظار الحالية
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {waitingPatients.map((patient, index) => (
              <div
                key={patient.id}
                className={`flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                  patient.status === 'called' 
                    ? 'bg-green-50 border-green-200' 
                    : patient.priority === 'urgent'
                    ? 'bg-red-50 border-red-200'
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center space-x-4 space-x-reverse flex-1">
                  {/* Queue Number */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                    patient.priority === 'urgent' ? 'bg-red-500' :
                    patient.priority === 'high' ? 'bg-orange-500' : 'bg-blue-500'
                  }`}>
                    {index + 1}
                  </div>

                  {/* Patient Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="font-semibold text-gray-900">{patient.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs border ${getPriorityColor(patient.priority)}`}>
                        {getPriorityText(patient.priority)}
                      </span>
                      {patient.status === 'called' && (
                        <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                          تم الاستدعاء
                        </span>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <UserCheck className="w-4 h-4" />
                        {patient.doctor}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        موعد: {patient.appointmentTime}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {patient.type}
                      </div>
                      <div className="flex items-center gap-1">
                        <Timer className={`w-4 h-4 ${getWaitingTimeColor(patient.waitingTime)}`} />
                        <span className={getWaitingTimeColor(patient.waitingTime)}>
                          انتظار: {patient.waitingTime} دقيقة
                        </span>
                      </div>
                    </div>

                    <div className="text-sm text-gray-500 mt-1">
                      وصل في: {patient.arrivalTime} | هاتف: {patient.phone}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  {patient.status !== 'called' && (
                    <>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => movePatientUp(patient.id)}
                        disabled={index === 0}
                        title="تقديم في القائمة"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => movePatientDown(patient.id)}
                        disabled={index === waitingPatients.length - 1}
                        title="تأخير في القائمة"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => callPatient(patient.id)}
                        className="text-green-600 hover:text-green-700"
                        title="استدعاء المريض"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                    </>
                  )}
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => removeFromQueue(patient.id)}
                    className="text-red-600 hover:text-red-700"
                    title="إزالة من القائمة"
                  >
                    <XCircle className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            {waitingPatients.length === 0 && (
              <div className="text-center py-8">
                <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">لا توجد مرضى في قائمة الانتظار</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WaitingList;

