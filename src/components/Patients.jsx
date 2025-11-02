import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  User, 
  Phone, 
  Mail, 
  Calendar, 
  MapPin, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Eye,
  FileText,
  UserPlus,
  Heart,
  Activity
} from 'lucide-react';

const Patients = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Dummy data - في التطبيق الحقيقي سيتم جلبها من Firebase
  const patients = [
    {
      id: 1,
      name: 'أحمد محمد علي',
      phone: '0501234567',
      email: 'ahmed@example.com',
      age: 35,
      gender: 'ذكر',
      address: 'الرياض، حي النخيل',
      bloodType: 'O+',
      lastVisit: '2024-11-01',
      totalVisits: 12,
      medicalHistory: ['ضغط الدم', 'السكري'],
      status: 'active',
      emergencyContact: 'فاطمة علي - 0509876543'
    },
    {
      id: 2,
      name: 'فاطمة عبدالله',
      phone: '0507654321',
      email: 'fatima@example.com',
      age: 28,
      gender: 'أنثى',
      address: 'جدة، حي الصفا',
      bloodType: 'A+',
      lastVisit: '2024-10-28',
      totalVisits: 8,
      medicalHistory: ['حساسية الطعام'],
      status: 'active',
      emergencyContact: 'محمد عبدالله - 0501112233'
    },
    {
      id: 3,
      name: 'عبدالله سالم',
      phone: '0509876543',
      email: 'abdullah@example.com',
      age: 45,
      gender: 'ذكر',
      address: 'الدمام، حي الشاطئ',
      bloodType: 'B+',
      lastVisit: '2024-10-15',
      totalVisits: 25,
      medicalHistory: ['أمراض القلب', 'الكوليسترول'],
      status: 'inactive',
      emergencyContact: 'نورا سالم - 0505554444'
    },
    {
      id: 4,
      name: 'مريم أحمد',
      phone: '0502468135',
      email: 'mariam@example.com',
      age: 32,
      gender: 'أنثى',
      address: 'مكة، حي العزيزية',
      bloodType: 'AB+',
      lastVisit: '2024-11-02',
      totalVisits: 6,
      medicalHistory: [],
      status: 'active',
      emergencyContact: 'أحمد محمد - 0508887777'
    },
    {
      id: 5,
      name: 'خالد محمود',
      phone: '0508642097',
      email: 'khalid@example.com',
      age: 52,
      gender: 'ذكر',
      address: 'المدينة، حي قباء',
      bloodType: 'O-',
      lastVisit: '2024-10-30',
      totalVisits: 18,
      medicalHistory: ['التهاب المفاصل', 'الربو'],
      status: 'active',
      emergencyContact: 'سعاد محمود - 0503336666'
    }
  ];

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.phone.includes(searchTerm) ||
                         patient.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' || patient.status === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status) => {
    return status === 'active' ? 'نشط' : 'غير نشط';
  };

  return (
    <div className="p-6 space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">إدارة المرضى</h1>
          <p className="text-gray-600 mt-1">إدارة بيانات المرضى والسجلات الطبية</p>
        </div>
        <div className="flex gap-3">
          <Button className="medical-button-primary">
            <UserPlus className="w-4 h-4 ml-2" />
            مريض جديد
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
            placeholder="البحث عن مريض بالاسم أو رقم الهاتف أو البريد الإلكتروني..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="medical-input pr-10"
          />
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
            className="medical-input"
          >
            <option value="all">جميع المرضى</option>
            <option value="active">المرضى النشطين</option>
            <option value="inactive">المرضى غير النشطين</option>
          </select>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">إجمالي المرضى</p>
                <p className="text-2xl font-bold text-blue-900">{patients.length}</p>
              </div>
              <User className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">المرضى النشطين</p>
                <p className="text-2xl font-bold text-green-900">
                  {patients.filter(p => p.status === 'active').length}
                </p>
              </div>
              <Activity className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600">مرضى جدد هذا الشهر</p>
                <p className="text-2xl font-bold text-purple-900">8</p>
              </div>
              <UserPlus className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600">حالات طوارئ</p>
                <p className="text-2xl font-bold text-red-900">2</p>
              </div>
              <Heart className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Patients List */}
      <Card className="medical-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">
            قائمة المرضى ({filteredPatients.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPatients.map((patient) => (
              <div
                key={patient.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-4 space-x-reverse flex-1">
                  {/* Avatar */}
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>

                  {/* Patient Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="font-semibold text-gray-900">{patient.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(patient.status)}`}>
                        {getStatusText(patient.status)}
                      </span>
                      <span className="text-xs text-gray-500">
                        {patient.age} سنة - {patient.gender}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        {patient.phone}
                      </div>
                      <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        {patient.email}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {patient.address}
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-gray-500 mt-2">
                      <span>فصيلة الدم: {patient.bloodType}</span>
                      <span>آخر زيارة: {patient.lastVisit}</span>
                      <span>إجمالي الزيارات: {patient.totalVisits}</span>
                    </div>

                    {patient.medicalHistory.length > 0 && (
                      <div className="flex items-center gap-2 mt-2">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          التاريخ المرضي: {patient.medicalHistory.join(', ')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" title="عرض السجل الطبي">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" title="تعديل البيانات">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" title="حذف المريض">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            {filteredPatients.length === 0 && (
              <div className="text-center py-8">
                <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">لا توجد مرضى تطابق البحث</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Patients;

