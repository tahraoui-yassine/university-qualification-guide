import { BookOpen, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 space-x-reverse">
              <div className="bg-blue-600 p-2 rounded-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold arabic-title">دليل التأهيل الجامعي</h3>
            </div>
            <p className="text-gray-300 arabic-text leading-relaxed">
              دليل شامل يوضح جميع إجراءات ومتطلبات التأهيل الجامعي للأساتذة والباحثين في الجزائر.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold arabic-subtitle">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-300 hover:text-white transition-colors arabic-text">
                  الصفحة الرئيسية
                </a>
              </li>
              <li>
                <a href="/stages" className="text-gray-300 hover:text-white transition-colors arabic-text">
                  مراحل التأهيل
                </a>
              </li>
              <li>
                <a href="/faq" className="text-gray-300 hover:text-white transition-colors arabic-text">
                  الأسئلة الشائعة
                </a>
              </li>
              <li>
                <a href="/documents" className="text-gray-300 hover:text-white transition-colors arabic-text">
                  الوثائق المطلوبة
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Framework */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold arabic-subtitle">الإطار القانوني</h3>
            <ul className="space-y-2">
              <li className="text-gray-300 arabic-text">
                المرسوم التنفيذي رقم 21-50
              </li>
              <li className="text-gray-300 arabic-text">
                المؤرخ في 28 يناير 2021
              </li>
              <li className="text-gray-300 arabic-text">
                القرار الوزاري رقم 804
              </li>
              <li className="text-gray-300 arabic-text">
                المؤرخ في 14 يوليو 2021
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold arabic-subtitle">معلومات الاتصال</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 space-x-reverse">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300 arabic-text">info@mesrs.dz</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <Phone className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300 arabic-text">+213 21 XX XX XX</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300 arabic-text">الجزائر العاصمة، الجزائر</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 arabic-text">
              © 2024 وزارة التعليم العالي والبحث العلمي. جميع الحقوق محفوظة.
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <a
                href="https://www.mesrs.dz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors flex items-center space-x-2 space-x-reverse arabic-text"
              >
                <span>موقع الوزارة</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
