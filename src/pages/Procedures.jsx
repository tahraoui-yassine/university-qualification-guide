import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  FileText,
  Users,
  Calendar,
  Award,
  Info
} from 'lucide-react';
import data from '../assets/data.json';

const Procedures = () => {
  const [currentStep, setCurrentStep] = useState(1);
  
  const procedures = [
    {
      id: 1,
      title: 'التحقق من الشروط الأساسية',
      description: 'تأكد من استيفاء جميع الشروط المطلوبة للتأهيل الجامعي',
      icon: CheckCircle,
      color: 'blue',
      details: [
        'التحقق من الرتبة الحالية (أستاذ محاضر قسم ب أو أستاذ بحث قسم ب)',
        'التأكد من مدة الخدمة (3 سنوات على الأقل)',
        'التحقق من وجود شهادة الدكتوراه',
        'التأكد من وجود مقال علمي منشور خارج الأطروحة'
      ],
      duration: '1-2 أيام',
      tips: 'راجع جميع الوثائق الشخصية والأكاديمية قبل البدء'
    },
    {
      id: 2,
      title: 'تجميع الوثائق المطلوبة',
      description: 'إعداد وتجميع جميع الوثائق والمستندات اللازمة',
      icon: FileText,
      color: 'green',
      details: [
        'مقرر التثبيت في الرتبة الحالية',
        'شهادة عمل حديثة (لا تتجاوز شهر واحد)',
        'نسخة من جميع الشهادات الجامعية',
        'أطروحة الدكتوراه بصيغة PDF',
        'ملخص الأعمال البيداغوجية والعلمية (5-10 صفحات)'
      ],
      duration: '3-5 أيام',
      tips: 'تأكد من وضوح جميع الوثائق وصحة المعلومات'
    },
    {
      id: 3,
      title: 'إنشاء حساب PROGRES',
      description: 'الحصول على حساب إلكتروني على منصة PROGRES',
      icon: Users,
      color: 'purple',
      details: [
        'التواصل مع المصلحة المسؤولة في المؤسسة',
        'تقديم المعلومات الشخصية المطلوبة',
        'الحصول على بيانات الدخول للمنصة',
        'تفعيل الحساب وتسجيل الدخول الأول'
      ],
      duration: '1-3 أيام',
      tips: 'احتفظ ببيانات الدخول في مكان آمن'
    },
    {
      id: 4,
      title: 'إيداع الملف إلكترونياً',
      description: 'رفع جميع الوثائق على المنصة الرقمية',
      icon: Calendar,
      color: 'orange',
      details: [
        'تسجيل الدخول إلى منصة PROGRES',
        'رفع جميع الوثائق المطلوبة',
        'ملء التقارير المطلوبة مباشرة على المنصة',
        'مراجعة الملف والتأكد من اكتماله',
        'إرسال الملف للمراجعة'
      ],
      duration: '1-2 أيام',
      tips: 'تأكد من رفع جميع الملفات بالصيغة المطلوبة'
    },
    {
      id: 5,
      title: 'المراجعة الإدارية',
      description: 'مراجعة الملف من قبل إدارة المؤسسة',
      icon: CheckCircle,
      color: 'indigo',
      details: [
        'مراجعة الجانب الإداري للملف',
        'التحقق من الجانب التأطيري والبيداغوجي',
        'المصادقة من مدير المؤسسة أو رئيس الندوة الجهوية',
        'إرسال الملف للجنة الجهوية للتقييم'
      ],
      duration: '5-10 أيام',
      tips: 'تابع مع إدارة المؤسسة لضمان سرعة المراجعة'
    },
    {
      id: 6,
      title: 'التقييم من اللجنة الجهوية',
      description: 'دراسة وتقييم الملف من قبل اللجنة المختصة',
      icon: Award,
      color: 'red',
      details: [
        'دراسة الملف من قبل اللجنة الفرعية المختصة',
        'تقييم الأعمال العلمية والبيداغوجية',
        'احتساب النقاط وفقاً لشبكة التقييم المعتمدة',
        'اتخاذ قرار القبول أو الرفض'
      ],
      duration: '15-30 يوم',
      tips: 'هذه المرحلة تتطلب الصبر والانتظار'
    },
    {
      id: 7,
      title: 'الإعلان عن النتائج',
      description: 'إعلان نتائج التقييم والإجراءات التالية',
      icon: Info,
      color: 'teal',
      details: [
        'إرسال محاضر النتائج للوزارة للمصادقة',
        'تبليغ النتائج لمديري المؤسسات',
        'إشعار المترشحين بالنتائج عبر PROGRES',
        'إعداد قرارات الترقية للناجحين'
      ],
      duration: '10-15 يوم',
      tips: 'ستصلك النتيجة عبر حسابك على منصة PROGRES'
    }
  ];

  const currentProcedure = procedures.find(p => p.id === currentStep);
  
  const nextStep = () => {
    if (currentStep < procedures.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-800 border-blue-200',
      green: 'bg-green-100 text-green-800 border-green-200',
      purple: 'bg-purple-100 text-purple-800 border-purple-200',
      orange: 'bg-orange-100 text-orange-800 border-orange-200',
      indigo: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      red: 'bg-red-100 text-red-800 border-red-200',
      teal: 'bg-teal-100 text-teal-800 border-teal-200'
    };
    return colors[color] || colors.blue;
  };

  const getIconColor = (color) => {
    const colors = {
      blue: 'text-blue-600',
      green: 'text-green-600',
      purple: 'text-purple-600',
      orange: 'text-orange-600',
      indigo: 'text-indigo-600',
      red: 'text-red-600',
      teal: 'text-teal-600'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-purple-600 p-4 rounded-full">
              <Calendar className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4 arabic-title">
            إجراءات التأهيل الجامعي
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto arabic-text">
            دليل خطوة بخطوة لجميع الإجراءات المطلوبة في عملية التأهيل الجامعي
          </p>
        </div>

        {/* Progress Timeline */}
        <div className="mb-12">
          <div className="flex justify-center overflow-x-auto pb-4">
            <div className="flex items-center space-x-4 space-x-reverse min-w-max">
              {procedures.map((procedure, index) => {
                const Icon = procedure.icon;
                const isActive = procedure.id === currentStep;
                const isCompleted = procedure.id < currentStep;
                
                return (
                  <div key={procedure.id} className="flex items-center">
                    <div
                      className={`flex flex-col items-center cursor-pointer transition-all ${
                        isActive ? 'scale-110' : ''
                      }`}
                      onClick={() => setCurrentStep(procedure.id)}
                    >
                      <div
                        className={`flex items-center justify-center w-12 h-12 rounded-full border-2 mb-2 ${
                          isActive
                            ? `bg-${procedure.color}-600 border-${procedure.color}-600 text-white`
                            : isCompleted
                            ? 'bg-green-600 border-green-600 text-white'
                            : 'bg-white border-gray-300 text-gray-400'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle className="h-6 w-6" />
                        ) : (
                          <Icon className="h-6 w-6" />
                        )}
                      </div>
                      <div className="text-xs text-center max-w-20 arabic-text">
                        <div className={`font-medium ${
                          isActive ? `text-${procedure.color}-600` : 'text-gray-600'
                        }`}>
                          الخطوة {procedure.id}
                        </div>
                      </div>
                    </div>
                    
                    {index < procedures.length - 1 && (
                      <div className={`w-16 h-1 mx-2 ${
                        procedure.id < currentStep ? 'bg-green-600' : 'bg-gray-300'
                      }`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Current Step Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card className={`border-2 ${getColorClasses(currentProcedure.color)}`}>
              <CardHeader>
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className={`p-3 rounded-full bg-white`}>
                    <currentProcedure.icon className={`h-8 w-8 ${getIconColor(currentProcedure.color)}`} />
                  </div>
                  <div>
                    <CardTitle className="text-2xl arabic-subtitle">
                      {currentProcedure.title}
                    </CardTitle>
                    <Badge variant="secondary" className="mt-2 arabic-text">
                      الخطوة {currentStep} من {procedures.length}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-lg text-gray-700 arabic-text leading-relaxed mb-6">
                  {currentProcedure.description}
                </CardDescription>
                
                {/* Details */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 arabic-subtitle mb-4">
                    التفاصيل المطلوبة:
                  </h3>
                  <ul className="space-y-3">
                    {currentProcedure.details.map((detail, index) => (
                      <li key={index} className="flex items-start space-x-3 space-x-reverse">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 arabic-text">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Duration and Tips */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-center space-x-2 space-x-reverse mb-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <span className="font-medium text-blue-900 arabic-text">المدة المتوقعة</span>
                    </div>
                    <p className="text-blue-800 arabic-text">{currentProcedure.duration}</p>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <div className="flex items-center space-x-2 space-x-reverse mb-2">
                      <AlertCircle className="h-5 w-5 text-yellow-600" />
                      <span className="font-medium text-yellow-900 arabic-text">نصيحة مهمة</span>
                    </div>
                    <p className="text-yellow-800 arabic-text">{currentProcedure.tips}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="arabic-text"
              >
                <ArrowRight className="ml-2 h-4 w-4" />
                الخطوة السابقة
              </Button>
              
              <Button
                onClick={nextStep}
                disabled={currentStep === procedures.length}
                className="arabic-text"
              >
                الخطوة التالية
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* All Steps Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="arabic-subtitle">جميع الخطوات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {procedures.map((procedure) => {
                    const Icon = procedure.icon;
                    const isActive = procedure.id === currentStep;
                    const isCompleted = procedure.id < currentStep;
                    
                    return (
                      <div
                        key={procedure.id}
                        className={`flex items-center space-x-3 space-x-reverse p-3 rounded-lg cursor-pointer transition-colors ${
                          isActive 
                            ? `bg-${procedure.color}-50 border border-${procedure.color}-200` 
                            : isCompleted
                            ? 'bg-green-50 border border-green-200'
                            : 'hover:bg-gray-50'
                        }`}
                        onClick={() => setCurrentStep(procedure.id)}
                      >
                        <div className={`p-2 rounded-full ${
                          isActive 
                            ? `bg-${procedure.color}-600 text-white`
                            : isCompleted
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {isCompleted ? (
                            <CheckCircle className="h-4 w-4" />
                          ) : (
                            <Icon className="h-4 w-4" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className={`font-medium arabic-text ${
                            isActive 
                              ? `text-${procedure.color}-900` 
                              : isCompleted
                              ? 'text-green-900'
                              : 'text-gray-900'
                          }`}>
                            {procedure.title}
                          </p>
                          <p className="text-sm text-gray-600 arabic-text">
                            {procedure.duration}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Legal Framework */}
            <Card className="bg-gray-50 border-gray-200">
              <CardHeader>
                <CardTitle className="arabic-subtitle">الإطار القانوني</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {data.legal_framework.map((law, index) => (
                    <div key={index} className="p-3 bg-white rounded-lg border">
                      <p className="font-medium text-gray-900 arabic-text">
                        {law.name}
                      </p>
                      <p className="text-sm text-gray-600 arabic-text">
                        {law.date}
                      </p>
                      <p className="text-sm text-gray-700 arabic-text mt-1">
                        {law.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Procedures;
