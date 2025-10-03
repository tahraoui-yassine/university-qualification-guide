import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle, 
  Circle, 
  ArrowLeft, 
  ArrowRight, 
  FileText, 
  Users, 
  Clock,
  AlertCircle
} from 'lucide-react';
import data from '../assets/data.json';

const Stages = () => {
  const [currentStage, setCurrentStage] = useState(1);
  const stages = data.stages;
  const questions = data.questions;

  const getStageQuestions = (stageId) => {
    return questions.filter(q => q.stage === stageId);
  };

  const getStageIcon = (stageId) => {
    const icons = {
      1: FileText,
      2: Users,
      3: CheckCircle,
      4: AlertCircle
    };
    return icons[stageId] || Circle;
  };

  const nextStage = () => {
    if (currentStage < stages.length) {
      setCurrentStage(currentStage + 1);
    }
  };

  const prevStage = () => {
    if (currentStage > 1) {
      setCurrentStage(currentStage - 1);
    }
  };

  const currentStageData = stages.find(s => s.id === currentStage);
  const currentQuestions = getStageQuestions(currentStage);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 arabic-title">
            مراحل التأهيل الجامعي
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto arabic-text">
            تتكون عملية التأهيل الجامعي من أربع مراحل متتالية، كل مرحلة لها متطلباتها وإجراءاتها الخاصة
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex justify-center">
            <div className="flex items-center space-x-4 space-x-reverse">
              {stages.map((stage, index) => {
                const Icon = getStageIcon(stage.id);
                const isActive = stage.id === currentStage;
                const isCompleted = stage.id < currentStage;
                
                return (
                  <div key={stage.id} className="flex items-center">
                    <div
                      className={`flex items-center justify-center w-12 h-12 rounded-full border-2 cursor-pointer transition-all ${
                        isActive
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : isCompleted
                          ? 'bg-green-600 border-green-600 text-white'
                          : 'bg-white border-gray-300 text-gray-400'
                      }`}
                      onClick={() => setCurrentStage(stage.id)}
                    >
                      {isCompleted ? (
                        <CheckCircle className="h-6 w-6" />
                      ) : (
                        <Icon className="h-6 w-6" />
                      )}
                    </div>
                    
                    {index < stages.length - 1 && (
                      <div className={`w-16 h-1 mx-2 ${
                        stage.id < currentStage ? 'bg-green-600' : 'bg-gray-300'
                      }`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Stage Labels */}
          <div className="flex justify-center mt-4">
            <div className="grid grid-cols-4 gap-8 text-center">
              {stages.map((stage) => (
                <div key={stage.id} className="max-w-32">
                  <p className={`text-sm font-medium arabic-text ${
                    stage.id === currentStage ? 'text-blue-600' : 'text-gray-600'
                  }`}>
                    {stage.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Current Stage Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stage Details */}
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <CardHeader>
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">
                    {currentStage}
                  </div>
                  <div>
                    <CardTitle className="text-2xl arabic-subtitle">
                      {currentStageData.title}
                    </CardTitle>
                    <Badge variant="secondary" className="mt-2 arabic-text">
                      المرحلة {currentStage} من {stages.length}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-lg text-gray-700 arabic-text leading-relaxed mb-6">
                  {currentStageData.description}
                </CardDescription>
                
                {/* Stage Questions */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 arabic-subtitle">
                    الأسئلة المتعلقة بهذه المرحلة
                  </h3>
                  
                  {currentQuestions.map((question) => (
                    <Card key={question.id} className="border-l-4 border-l-blue-500">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg arabic-subtitle text-blue-900">
                          {question.question}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 arabic-text leading-relaxed">
                          {question.answer}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={prevStage}
                disabled={currentStage === 1}
                className="arabic-text"
              >
                <ArrowRight className="ml-2 h-4 w-4" />
                المرحلة السابقة
              </Button>
              
              <Button
                onClick={nextStage}
                disabled={currentStage === stages.length}
                className="arabic-text"
              >
                المرحلة التالية
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* All Stages Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="arabic-subtitle">جميع المراحل</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {stages.map((stage) => {
                    const Icon = getStageIcon(stage.id);
                    const isActive = stage.id === currentStage;
                    
                    return (
                      <div
                        key={stage.id}
                        className={`flex items-center space-x-3 space-x-reverse p-3 rounded-lg cursor-pointer transition-colors ${
                          isActive ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                        }`}
                        onClick={() => setCurrentStage(stage.id)}
                      >
                        <div className={`p-2 rounded-full ${
                          isActive ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                        }`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className={`font-medium arabic-text ${
                            isActive ? 'text-blue-900' : 'text-gray-900'
                          }`}>
                            {stage.title}
                          </p>
                          <p className="text-sm text-gray-600 arabic-text">
                            {getStageQuestions(stage.id).length} أسئلة
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="arabic-subtitle">إحصائيات سريعة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 arabic-text">إجمالي المراحل</span>
                    <Badge variant="secondary">{stages.length}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 arabic-text">إجمالي الأسئلة</span>
                    <Badge variant="secondary">{questions.length}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 arabic-text">المرحلة الحالية</span>
                    <Badge className="bg-blue-600">{currentStage}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 arabic-text">التقدم</span>
                    <Badge variant="outline">
                      {Math.round((currentStage / stages.length) * 100)}%
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Help Card */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900 arabic-subtitle">
                  <Clock className="inline-block ml-2 h-5 w-5" />
                  نصيحة مهمة
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-blue-800 arabic-text leading-relaxed">
                  تأكد من قراءة جميع المتطلبات والوثائق المطلوبة لكل مرحلة قبل البدء في الإجراءات.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stages;
