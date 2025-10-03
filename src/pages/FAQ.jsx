import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle, 
  Filter,
  X
} from 'lucide-react';
import data from '../assets/data.json';

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState('all');
  const [expandedQuestions, setExpandedQuestions] = useState(new Set());
  
  const questions = data.questions;
  const stages = data.stages;

  // Filter questions based on search and stage
  const filteredQuestions = questions.filter(question => {
    const matchesSearch = searchQuery === '' || 
      question.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      question.answer.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStage = selectedStage === 'all' || 
      question.stage === parseInt(selectedStage);
    
    return matchesSearch && matchesStage;
  });

  const toggleQuestion = (questionId) => {
    const newExpanded = new Set(expandedQuestions);
    if (newExpanded.has(questionId)) {
      newExpanded.delete(questionId);
    } else {
      newExpanded.add(questionId);
    }
    setExpandedQuestions(newExpanded);
  };

  const expandAll = () => {
    setExpandedQuestions(new Set(filteredQuestions.map(q => q.id)));
  };

  const collapseAll = () => {
    setExpandedQuestions(new Set());
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedStage('all');
  };

  const getStageTitle = (stageId) => {
    const stage = stages.find(s => s.id === stageId);
    return stage ? stage.title : 'أسئلة متفرقة';
  };

  const getCategoryBadgeColor = (category) => {
    const colors = {
      'general': 'bg-blue-100 text-blue-800',
      'requirements': 'bg-green-100 text-green-800',
      'documents': 'bg-purple-100 text-purple-800',
      'eligibility': 'bg-orange-100 text-orange-800',
      'submission': 'bg-red-100 text-red-800',
      'acceptance': 'bg-indigo-100 text-indigo-800',
      'committee': 'bg-pink-100 text-pink-800',
      'organization': 'bg-yellow-100 text-yellow-800',
      'process': 'bg-gray-100 text-gray-800',
      'evaluation': 'bg-teal-100 text-teal-800',
      'deliberation': 'bg-cyan-100 text-cyan-800',
      'results': 'bg-emerald-100 text-emerald-800',
      'appeal': 'bg-rose-100 text-rose-800',
      'miscellaneous': 'bg-slate-100 text-slate-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-600 p-4 rounded-full">
              <HelpCircle className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4 arabic-title">
            الأسئلة والأجوبة
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto arabic-text">
            جميع الأسئلة الشائعة حول التأهيل الجامعي مع إجابات مفصلة وواضحة
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="البحث في الأسئلة والأجوبة..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10 arabic-text"
                />
              </div>

              {/* Stage Filter */}
              <div className="flex items-center space-x-4 space-x-reverse">
                <Filter className="h-4 w-4 text-gray-500" />
                <select
                  value={selectedStage}
                  onChange={(e) => setSelectedStage(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 arabic-text bg-white"
                >
                  <option value="all">جميع المراحل</option>
                  {stages.map(stage => (
                    <option key={stage.id} value={stage.id}>
                      المرحلة {stage.id}: {stage.title}
                    </option>
                  ))}
                  <option value="5">أسئلة متفرقة</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2 space-x-reverse">
                <Button variant="outline" size="sm" onClick={expandAll} className="arabic-text">
                  توسيع الكل
                </Button>
                <Button variant="outline" size="sm" onClick={collapseAll} className="arabic-text">
                  طي الكل
                </Button>
                {(searchQuery || selectedStage !== 'all') && (
                  <Button variant="outline" size="sm" onClick={clearFilters} className="arabic-text">
                    <X className="h-4 w-4 ml-1" />
                    مسح الفلاتر
                  </Button>
                )}
              </div>
            </div>

            {/* Results Count */}
            <div className="mt-4 text-sm text-gray-600 arabic-text">
              عرض {filteredQuestions.length} من {questions.length} سؤال
            </div>
          </CardContent>
        </Card>

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <HelpCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2 arabic-subtitle">
                  لم يتم العثور على أسئلة
                </h3>
                <p className="text-gray-600 arabic-text">
                  جرب تغيير كلمات البحث أو الفلاتر للعثور على ما تبحث عنه
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredQuestions.map((question) => {
              const isExpanded = expandedQuestions.has(question.id);
              
              return (
                <Card key={question.id} className="overflow-hidden">
                  <CardHeader
                    className="cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => toggleQuestion(question.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 space-x-reverse mb-2">
                          <Badge variant="outline" className="arabic-text">
                            السؤال {question.id}
                          </Badge>
                          <Badge className={getCategoryBadgeColor(question.category)}>
                            {getStageTitle(question.stage)}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg arabic-subtitle text-gray-900 leading-relaxed">
                          {question.question}
                        </CardTitle>
                      </div>
                      <div className="mr-4">
                        {isExpanded ? (
                          <ChevronUp className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500" />
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  
                  {isExpanded && (
                    <CardContent className="border-t border-gray-100 bg-gray-50">
                      <div className="py-4">
                        <p className="text-gray-700 arabic-text leading-relaxed whitespace-pre-line">
                          {question.answer}
                        </p>
                      </div>
                    </CardContent>
                  )}
                </Card>
              );
            })
          )}
        </div>

        {/* Quick Stats */}
        {filteredQuestions.length > 0 && (
          <Card className="mt-12 bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {questions.length}
                  </div>
                  <div className="text-sm text-blue-800 arabic-text">
                    إجمالي الأسئلة
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {stages.length}
                  </div>
                  <div className="text-sm text-blue-800 arabic-text">
                    المراحل
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {expandedQuestions.size}
                  </div>
                  <div className="text-sm text-blue-800 arabic-text">
                    أسئلة مفتوحة
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {filteredQuestions.length}
                  </div>
                  <div className="text-sm text-blue-800 arabic-text">
                    نتائج البحث
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default FAQ;
