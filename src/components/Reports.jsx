import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Download, 
  Calendar, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Users,
  UserCheck,
  Clock,
  BarChart3,
  PieChart,
  LineChart,
  Filter,
  Eye
} from 'lucide-react';

const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedReport, setSelectedReport] = useState('overview');

  // Dummy data - في التطبيق الحقيقي سيتم جلبها من Firebase
  const reportData = {
    overview: {
      totalRevenue: 125000,
      totalAppointments: 450,
      totalPatients: 320,
      averageWaitTime: 18,
      revenueGrowth: 12.5,
      appointmentsGrowth: 8.3,
      patientsGrowth: 15.2,
      waitTimeChange: -5.2
    },
    monthlyRevenue: [
      { month: 'يناير', revenue: 95000, appointments: 380 },
      { month: 'فبراير', revenue: 102000, appointments: 410 },
      { month: 'مارس', revenue: 118000, appointments: 445 },
      { month: 'أبريل', revenue: 125000, appointments: 450 }
    ],
    doctorPerformance: [
      { name: 'د. سارة أحمد', patients: 120, revenue: 35000, rating: 4.8 },
      { name: 'د. محمد حسن', patients: 95, revenue: 42000, rating: 4.9 },
      { name: 'د. نور الدين', patients: 85, revenue: 38000, rating: 4.7 },
      { name: 'د. فاطمة الزهراء', patients: 78, revenue: 32000, rating: 4.9 }
    ],
    appointmentsByType: [
      { type: 'كشف عام', count: 180, percentage: 40 },
      { type: 'استشارة', count: 135, percentage: 30 },
      { type: 'متابعة', count: 90, percentage: 20 },
      { type: 'طوارئ', count: 45, percentage: 10 }
    ],
    patientDemographics: [
      { ageGroup: '0-18', count: 85, percentage: 26.6 },
      { ageGroup: '19-35', count: 120, percentage: 37.5 },
      { ageGroup: '36-50', count: 75, percentage: 23.4 },
      { ageGroup: '51+', count: 40, percentage: 12.5 }
    ]
  };

  const reportTypes = [
    { id: 'overview', name: 'نظرة عامة', icon: BarChart3 },
    { id: 'financial', name: 'التقارير المالية', icon: DollarSign },
    { id: 'appointments', name: 'تقارير المواعيد', icon: Calendar },
    { id: 'patients', name: 'تقارير المرضى', icon: Users },
    { id: 'doctors', name: 'أداء الأطباء', icon: UserCheck }
  ];

  const periods = [
    { id: 'week', name: 'أسبوعي' },
    { id: 'month', name: 'شهري' },
    { id: 'quarter', name: 'ربع سنوي' },
    { id: 'year', name: 'سنوي' }
  ];

  const renderOverviewReport = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">إجمالي الإيرادات</p>
                <p className="text-2xl font-bold text-blue-900">
                  {reportData.overview.totalRevenue.toLocaleString()} ر.س
                </p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-500 ml-1" />
                  <span className="text-sm text-green-600">+{reportData.overview.revenueGrowth}%</span>
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">إجمالي المواعيد</p>
                <p className="text-2xl font-bold text-green-900">{reportData.overview.totalAppointments}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-500 ml-1" />
                  <span className="text-sm text-green-600">+{reportData.overview.appointmentsGrowth}%</span>
                </div>
              </div>
              <Calendar className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600">إجمالي المرضى</p>
                <p className="text-2xl font-bold text-purple-900">{reportData.overview.totalPatients}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-500 ml-1" />
                  <span className="text-sm text-green-600">+{reportData.overview.patientsGrowth}%</span>
                </div>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600">متوسط الانتظار</p>
                <p className="text-2xl font-bold text-orange-900">{reportData.overview.averageWaitTime} دقيقة</p>
                <div className="flex items-center mt-1">
                  <TrendingDown className="w-4 h-4 text-green-500 ml-1" />
                  <span className="text-sm text-green-600">{reportData.overview.waitTimeChange}%</span>
                </div>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LineChart className="w-5 h-5" />
              اتجاه الإيرادات الشهرية
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportData.monthlyRevenue.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium">{item.month}</span>
                  <div className="text-left">
                    <p className="font-semibold text-green-600">{item.revenue.toLocaleString()} ر.س</p>
                    <p className="text-sm text-gray-600">{item.appointments} موعد</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Appointment Types */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="w-5 h-5" />
              توزيع أنواع المواعيد
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {reportData.appointmentsByType.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full ${
                      index === 0 ? 'bg-blue-500' :
                      index === 1 ? 'bg-green-500' :
                      index === 2 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}></div>
                    <span>{item.type}</span>
                  </div>
                  <div className="text-left">
                    <span className="font-semibold">{item.count}</span>
                    <span className="text-sm text-gray-600 mr-2">({item.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Doctor Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserCheck className="w-5 h-5" />
            أداء الأطباء
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right py-3 px-4">الطبيب</th>
                  <th className="text-right py-3 px-4">عدد المرضى</th>
                  <th className="text-right py-3 px-4">الإيرادات</th>
                  <th className="text-right py-3 px-4">التقييم</th>
                </tr>
              </thead>
              <tbody>
                {reportData.doctorPerformance.map((doctor, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{doctor.name}</td>
                    <td className="py-3 px-4">{doctor.patients}</td>
                    <td className="py-3 px-4 text-green-600 font-semibold">
                      {doctor.revenue.toLocaleString()} ر.س
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span>{doctor.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Patient Demographics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            التركيبة العمرية للمرضى
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {reportData.patientDemographics.map((group, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-900">{group.count}</p>
                <p className="text-sm text-gray-600">{group.ageGroup} سنة</p>
                <p className="text-xs text-gray-500">{group.percentage}%</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="p-6 space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">التقارير والإحصائيات</h1>
          <p className="text-gray-600 mt-1">تقارير شاملة عن أداء المركز والإحصائيات المالية</p>
        </div>
        <div className="flex gap-3">
          <Button className="medical-button-secondary">
            <Download className="w-4 h-4 ml-2" />
            تصدير PDF
          </Button>
          <Button className="medical-button-secondary">
            <Download className="w-4 h-4 ml-2" />
            تصدير Excel
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
        {/* Report Type */}
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-gray-500" />
          <select
            value={selectedReport}
            onChange={(e) => setSelectedReport(e.target.value)}
            className="medical-input"
          >
            {reportTypes.map((type) => (
              <option key={type.id} value={type.id}>{type.name}</option>
            ))}
          </select>
        </div>

        {/* Period */}
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-500" />
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="medical-input"
          >
            {periods.map((period) => (
              <option key={period.id} value={period.id}>{period.name}</option>
            ))}
          </select>
        </div>

        {/* Date Range */}
        <div className="flex items-center gap-2">
          <input
            type="date"
            className="medical-input"
            defaultValue="2024-01-01"
          />
          <span className="text-gray-500">إلى</span>
          <input
            type="date"
            className="medical-input"
            defaultValue="2024-04-30"
          />
        </div>

        <Button className="medical-button-primary">
          <Eye className="w-4 h-4 ml-2" />
          عرض التقرير
        </Button>
      </div>

      {/* Report Content */}
      <div className="bg-white rounded-lg">
        {selectedReport === 'overview' && renderOverviewReport()}
        {selectedReport !== 'overview' && (
          <Card>
            <CardContent className="p-8 text-center">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {reportTypes.find(t => t.id === selectedReport)?.name}
              </h3>
              <p className="text-gray-600">هذا التقرير قيد التطوير وسيكون متاحاً قريباً</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4 text-center">
            <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-900">التقرير المالي اليومي</h3>
            <p className="text-sm text-gray-600">عرض الإيرادات والمصروفات اليومية</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4 text-center">
            <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-900">تقرير المواعيد</h3>
            <p className="text-sm text-gray-600">إحصائيات المواعيد والحضور</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-900">تقرير المرضى</h3>
            <p className="text-sm text-gray-600">إحصائيات المرضى الجدد والمراجعين</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reports;

