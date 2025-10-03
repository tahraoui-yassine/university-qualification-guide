import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  BookOpen, 
  FileText, 
  Users, 
  CheckCircle, 
  ArrowLeft, 
  GraduationCap,
  Award,
  Target,
  Clock
} from 'lucide-react';
import data from '../assets/data.json';

const Home = () => {
  const stages = data.stages;

  const features = [
    {
      icon: BookOpen,
      title: 'دليل شامل',
      description: 'جميع المعلومات والإجراءات في مكان واحد'
    },
    {
      icon: FileText,
      title: 'وثائق واضحة',
      description: 'قائمة مفصلة بجميع الوثائق المطلوبة'
    },
    {
      icon: Users,
      title: 'للجميع',
      description: 'مناسب لجميع الأساتذة والباحثين'
    },
    {
      icon: CheckCircle,
      title: 'محدث دائماً',
      description: 'معلومات محدثة وفقاً لآخر القوانين'
    }
  ];

  const stats = [
    {
      icon: GraduationCap,
      number: '4',
      label: 'مراحل أساسية',
      color: 'text-blue-600'
    },
    {
      icon: FileText,
      number: '21',
      label: 'سؤال وجواب',
      color: 'text-green-600'
    },
    {
      icon: Award,
      number: '9',
      label: 'وثائق مطلوبة',
      color: 'text-purple-600'
    },
    {
      icon: Target,
      number: '100%',
      label: 'دقة المعلومات',
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 rounded-full shadow-lg">
                <GraduationCap className="h-16 w-16 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 arabic-title">
              {data.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto arabic-text leading-relaxed">
              {data.introduction.text}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/stages">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg arabic-text">
                  ابدأ الآن
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </Button>
              </Link>
              
              <Link to="/faq">
                <Button variant="outline" size="lg" className="px-8 py-3 text-lg arabic-text">
                  الأسئلة الشائعة
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className={`p-3 rounded-full bg-gray-100`}>
                      <Icon className={`h-8 w-8 ${stat.color}`} />
                    </div>
                  </div>
                  <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                    {stat.number}
                  </div>
                  <div className="text-gray-600 arabic-text font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stages Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 arabic-title">
              مراحل التأهيل الجامعي
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto arabic-text">
              تتكون عملية التأهيل الجامعي من أربع مراحل أساسية يجب اتباعها بدقة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stages.map((stage, index) => (
              <Card key={stage.id} className="card-hover bg-white border-0 shadow-lg">
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">
                      {stage.id}
                    </div>
                  </div>
                  <CardTitle className="text-lg arabic-subtitle text-gray-900">
                    {stage.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-gray-600 arabic-text mb-6 leading-relaxed">
                    {stage.description}
                  </CardDescription>
                  <Link to={`/stages#stage-${stage.id}`}>
                    <Button variant="outline" size="sm" className="arabic-text">
                      عرض التفاصيل
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/stages">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 arabic-text">
                عرض جميع المراحل
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 arabic-title">
              لماذا تختار دليلنا؟
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto arabic-text">
              نوفر لك جميع المعلومات التي تحتاجها في مكان واحد مع واجهة سهلة الاستخدام
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="flex justify-center mb-6">
                    <div className="bg-blue-100 group-hover:bg-blue-200 p-4 rounded-full transition-colors">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 arabic-subtitle">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 arabic-text leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 arabic-title">
            هل أنت مستعد للبدء؟
          </h2>
          <p className="text-xl text-blue-100 mb-8 arabic-text">
            ابدأ رحلتك في التأهيل الجامعي اليوم واحصل على جميع المعلومات التي تحتاجها
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/stages">
              <Button size="lg" variant="secondary" className="px-8 py-3 text-lg arabic-text">
                عرض المراحل
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/documents">
              <Button size="lg" variant="outline" className="px-8 py-3 text-lg text-white border-white hover:bg-white hover:text-blue-600 arabic-text">
                الوثائق المطلوبة
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
