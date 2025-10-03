import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Download, 
  CheckCircle, 
  AlertTriangle, 
  Info,
  Calendar,
  FileCheck,
  Upload
} from 'lucide-react';
import data from '../assets/data.json';

const Documents = () => {
  const [checkedDocuments, setCheckedDocuments] = useState(new Set());
  const documents = data.documents;

  const toggleDocument = (docName) => {
    const newChecked = new Set(checkedDocuments);
    if (newChecked.has(docName)) {
      newChecked.delete(docName);
    } else {
      newChecked.add(docName);
    }
    setCheckedDocuments(newChecked);
  };

  const getFormatIcon = (format) => {
    switch (format.toLowerCase()) {
      case 'pdf':
        return <FileText className="h-5 w-5 text-red-600" />;
      case 'رقمي عبر المنصة':
        return <Upload className="h-5 w-5 text-blue-600" />;
      default:
        return <FileCheck className="h-5 w-5 text-gray-600" />;
    }
  };

  const getFormatBadgeColor = (format) => {
    switch (format.toLowerCase()) {
      case 'pdf':
        return 'bg-red-100 text-red-800';
      case 'رقمي عبر المنصة':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const completionPercentage = Math.round((checkedDocuments.size / documents.length) * 100);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-green-600 p-4 rounded-full">
              <FileText className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4 arabic-title">
            الوثائق المطلوبة
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto arabic-text">
            قائمة شاملة بجميع الوثائق والمستندات المطلوبة لملف التأهيل الجامعي
          </p>
        </div>

        {/* Progress Card */}
        <Card className="mb-8 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 arabic-subtitle">
                تقدم إعداد الوثائق
              </h3>
              <Badge className={`${completionPercentage === 100 ? 'bg-green-600' : 'bg-blue-600'}`}>
                {completionPercentage}% مكتمل
              </Badge>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div 
                className={`h-3 rounded-full transition-all duration-300 ${
                  completionPercentage === 100 ? 'bg-green-600' : 'bg-blue-600'
                }`}
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
            
            <div className="flex justify-between text-sm text-gray-600 arabic-text">
              <span>{checkedDocuments.size} من {documents.length} وثيقة جاهزة</span>
              <span>{documents.length - checkedDocuments.size} وثيقة متبقية</span>
            </div>
          </CardContent>
        </Card>

        {/* Important Notes */}
        <Card className="mb-8 border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 space-x-reverse text-orange-800 arabic-subtitle">
              <AlertTriangle className="h-5 w-5" />
              <span>ملاحظات مهمة</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-orange-700 arabic-text">
              <li className="flex items-start space-x-2 space-x-reverse">
                <Info className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>جميع الوثائق يجب أن تكون حديثة ومطابقة للمتطلبات المحددة</span>
              </li>
              <li className="flex items-start space-x-2 space-x-reverse">
                <Calendar className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>شهادة العمل يجب ألا يتجاوز تاريخ توقيعها شهر واحد من تاريخ فتح الدورة</span>
              </li>
              <li className="flex items-start space-x-2 space-x-reverse">
                <Upload className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>بعض التقارير يتم إدخالها مباشرة عبر المنصة الرقمية PROGRES</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Documents List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {documents.map((document, index) => {
            const isChecked = checkedDocuments.has(document.name);
            
            return (
              <Card 
                key={index} 
                className={`transition-all duration-200 cursor-pointer ${
                  isChecked 
                    ? 'border-green-500 bg-green-50 shadow-md' 
                    : 'hover:shadow-lg border-gray-200'
                }`}
                onClick={() => toggleDocument(document.name)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 space-x-reverse flex-1">
                      <div className="flex-shrink-0">
                        {getFormatIcon(document.format)}
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg arabic-subtitle text-gray-900 leading-relaxed">
                          {document.name}
                        </CardTitle>
                        <div className="flex items-center space-x-2 space-x-reverse mt-2">
                          <Badge className={getFormatBadgeColor(document.format)}>
                            {document.format}
                          </Badge>
                          {document.required && (
                            <Badge variant="destructive" className="arabic-text">
                              مطلوب
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex-shrink-0 mr-2">
                      {isChecked ? (
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      ) : (
                        <div className="h-6 w-6 border-2 border-gray-300 rounded-full"></div>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <CardDescription className="text-gray-700 arabic-text leading-relaxed">
                    {document.description}
                  </CardDescription>
                  
                  {document.format === 'PDF' && (
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center space-x-2 space-x-reverse text-blue-800 text-sm arabic-text">
                        <FileText className="h-4 w-4" />
                        <span>يجب أن يكون الملف بصيغة PDF وواضح القراءة</span>
                      </div>
                    </div>
                  )}
                  
                  {document.format === 'رقمي عبر المنصة' && (
                    <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center space-x-2 space-x-reverse text-green-800 text-sm arabic-text">
                        <Upload className="h-4 w-4" />
                        <span>يتم إدخال هذه المعلومات مباشرة عبر منصة PROGRES</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Summary Card */}
        <Card className="mt-12 bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900 arabic-subtitle">
              ملخص الوثائق
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {documents.length}
                </div>
                <div className="text-blue-800 arabic-text">
                  إجمالي الوثائق
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {documents.filter(doc => doc.required).length}
                </div>
                <div className="text-green-800 arabic-text">
                  وثائق إجبارية
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {documents.filter(doc => doc.format === 'PDF').length}
                </div>
                <div className="text-purple-800 arabic-text">
                  ملفات PDF
                </div>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-white rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2 arabic-subtitle">
                نصائح لإعداد الوثائق:
              </h4>
              <ul className="space-y-1 text-blue-800 arabic-text text-sm">
                <li>• تأكد من وضوح جميع الوثائق وقابليتها للقراءة</li>
                <li>• احتفظ بنسخ احتياطية من جميع الملفات</li>
                <li>• راجع المتطلبات قبل رفع الوثائق على المنصة</li>
                <li>• تأكد من صحة جميع المعلومات والتواريخ</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="mt-8 text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 arabic-text"
              onClick={() => setCheckedDocuments(new Set(documents.map(doc => doc.name)))}
            >
              تحديد جميع الوثائق كجاهزة
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-3 arabic-text"
              onClick={() => setCheckedDocuments(new Set())}
            >
              إعادة تعيين القائمة
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Documents;
