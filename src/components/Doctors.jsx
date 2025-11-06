import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  UserCheck, 
  Phone, 
  Mail, 
  Calendar, 
  Clock, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Eye,
  DollarSign,
  Star,
  Users,
  Activity,
  Award
} from 'lucide-react';

const Doctors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Dummy data - في التطبيق الحقيقي سيتم جلبها من Firebase
  const doctors = [
    {
      id: 1,
      name: 'د. سارة أحمد محمد',
      specialization: 'طب الأطفال',
      phone: '0501234567',
      email: 'dr.sarah@clinic.com',
      experience: 8,
      rating: 4.8,
      totalPatients: 245,
      todayAppointments: 12,
      fees: {
        consultation: 200,
        followUp: 100,
        emergency: 300
      },
      schedule: {
        sunday: { start: '08:00', end: '14:00' },
        monday: { start: '08:00', end: '14:00' },
        tuesday: { start: '08:00', end: '14:00' },
        wednesday: { start: '08:00', end: '14:00' },
        thursday: { start: '08:00', end: '14:00' },
        friday: 'off',
        saturday: 'off'
      },
      status: 'active',
      joinDate: '2020-03-15',
      qualifications: ['بكالوريوس الطب والجراحة', 'ماجستير طب الأطفال', 'زمالة حديثي الولادة']
    },
    {
      id: 2,
      name: 'د. محمد حسن علي',
      specialization: 'الطب الباطني',
      phone: '0507654321',
      email: 'dr.mohamed@clinic.com',
      experience: 12,
      rating: 4.9,
      totalPatients: 380,
      todayAppointments: 15,
      fees: {
        consultation: 250,
        followUp: 120,
        emergency: 350
      },
      schedule: {
        sunday: { start: '09:00', end: '15:00' },
        monday: { start: '09:00', end: '15:00' },
        tuesday: { start: '09:00', end: '15:00' },
        wednesday: { start: '09:00', end: '15:00' },
        thursday: { start: '09:00', end: '15:00' },
        friday: 'off',
        saturday: { start: '10:00', end: '13:00' }
      },
      status: 'active',
      joinDate: '2018-01-10',
      qualifications: ['بكالوريوس الطب والجراحة', 'ماجستير الطب الباطني', 'دكتوراه أمراض القلب']
    },
    {
      id: 3,
      name: 'د. نور الدين سالم',
      specialization: 'جراحة عامة',
      phone: '0509876543',
      email: 'dr.nour@clinic.com',
      experience: 15,
      rating: 4.7,
      totalPatients: 420,
      todayAppointments: 8,
      fees: {
        consultation: 300,
        followUp: 150,
        emergency: 500
      },
      schedule: {
        sunday: { start: '07:00', end: '13:00' },
        monday: { start: '07:00', end: '13:00' },
        tuesday: { start: '07:00', end: '13:00' },
        wednesday: { start: '07:00', end: '13:00' },
        thursday: { start: '07:00', end: '13:00' },
        friday: 'off',
        saturday: 'off'
      },
      status: 'active',
      joinDate: '2015-06-20',
      qualifications: ['بكالوريوس الطب والجراحة', 'ماجستير الجراحة العامة', 'زمالة جراحة المناظير']
    },
    {
      id: 4,
      name: 'د. فاطمة الزهراء',
      specialization: 'أمراض النساء والولادة',
      phone: '0502468135',
      email: 'dr.fatima@clinic.com',
      experience: 10,
      rating: 4.9,
      totalPatients: 320,
      todayAppointments: 10,
      fees: {
        consultation: 280,
        followUp: 140,
        emergency: 400
      },
      schedule: {
        sunday: { start: '08:30', end: '14:30' },
        monday: { start: '08:30', end: '14:30' },
        tuesday: { start: '08:30', end: '14:30' },
        wednesday: { start: '08:30', end: '14:30' },
        thursday: { start: '08:30', end: '14:30' },
        friday: 'off',
        saturday: { start: '09:00', end: '12:00' }
      },
      status: 'active',
      joinDate: '2019-02-01',
      qualifications: ['بكالوريوس الطب والجراحة', 'ماجستير أمراض النساء والولادة', 'دبلوم الموجات فوق الصوتية']
    }
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.phone.includes(searchTerm) ||
                         doctor.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' || doctor.status === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status) => {
    return status === 'active' ? 'نشط' : 'غير نشط';
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-4 h-4 fill-yellow-200 text-yellow-400" />);
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }

    return stars;
  };

  return (
    <div className="p-6 space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">إدارة الأطباء</h1>
          <p className="text-gray-600 mt-1">إدارة بيانات الأطباء والتخصصات والجداول</p>
        </div>
        <div className="flex gap-3">
          <Button className="medical-button-primary">
            <Plus className="w-4 h-4 ml-2" />
            طبيب جديد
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
            placeholder="البحث عن طبيب بالاسم أو التخصص أو رقم الهاتف..."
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
            <option value="all">جميع الأطباء</option>
            <option value="active">الأطباء النشطين</option>
            <option value="inactive">الأطباء غير النشطين</option>
          </select>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">إجمالي الأطباء</p>
                <p className="text-2xl font-bold text-blue-900">{doctors.length}</p>
              </div>
              <UserCheck className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">الأطباء النشطين</p>
                <p className="text-2xl font-bold text-green-900">
                  {doctors.filter(d => d.status === 'active').length}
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
                <p className="text-sm text-purple-600">التخصصات</p>
                <p className="text-2xl font-bold text-purple-900">
                  {new Set(doctors.map(d => d.specialization)).size}
                </p>
              </div>
              <Award className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600">مواعيد اليوم</p>
                <p className="text-2xl font-bold text-orange-900">
                  {doctors.reduce((sum, d) => sum + d.todayAppointments, 0)}
                </p>
              </div>
              <Calendar className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Doctors List */}
      <Card className="medical-card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">
            قائمة الأطباء ({filteredDoctors.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="flex flex-col lg:flex-row items-start lg:items-center justify-between p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
              >
                <div className="flex items-start space-x-4 space-x-reverse flex-1 w-full">
                  {/* Avatar */}
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <UserCheck className="w-8 h-8 text-blue-600" />
                  </div>

                  {/* Doctor Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 mb-3">
                      <h3 className="text-xl font-semibold text-gray-900">{doctor.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(doctor.status)} w-fit`}>
                        {getStatusText(doctor.status)}
                      </span>
                      <div className="flex items-center gap-1">
                        {renderStars(doctor.rating)}
                        <span className="text-sm text-gray-600 mr-1">({doctor.rating})</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-purple-500" />
                        <span className="font-medium">{doctor.specialization}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-green-500" />
                        <span>{doctor.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-blue-500" />
                        <span>{doctor.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-orange-500" />
                        <span>{doctor.experience} سنوات خبرة</span>
                      </div>
                    </div>

                    {/* Statistics */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div className="bg-white p-3 rounded-lg border">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-blue-500" />
                          <div>
                            <p className="text-xs text-gray-500">إجمالي المرضى</p>
                            <p className="font-semibold text-gray-900">{doctor.totalPatients}</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-lg border">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-green-500" />
                          <div>
                            <p className="text-xs text-gray-500">مواعيد اليوم</p>
                            <p className="font-semibold text-gray-900">{doctor.todayAppointments}</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-lg border">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-purple-500" />
                          <div>
                            <p className="text-xs text-gray-500">رسوم الكشف</p>
                            <p className="font-semibold text-gray-900">{doctor.fees.consultation} ر.س</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-lg border">
                        <div className="flex items-center gap-2">
                          <Activity className="w-4 h-4 text-red-500" />
                          <div>
                            <p className="text-xs text-gray-500">رسوم الطوارئ</p>
                            <p className="font-semibold text-gray-900">{doctor.fees.emergency} ر.س</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Qualifications */}
                    <div className="mb-3">
                      <p className="text-sm text-gray-500 mb-1">المؤهلات:</p>
                      <div className="flex flex-wrap gap-2">
                        {doctor.qualifications.map((qual, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            {qual}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-4 lg:mt-0">
                  <Button variant="ghost" size="sm" title="عرض الجدول">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" title="تعديل البيانات">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" title="حذف الطبيب">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            {filteredDoctors.length === 0 && (
              <div className="text-center py-8">
                <UserCheck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">لا توجد أطباء تطابق البحث</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Doctors;

