import { Tajawal } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const tajawal = Tajawal({ subsets: ["arabic"], weight: ["400", "700"] });

export const metadata = {
  title: "منصة تعليم الدوال التفاعلية",
  description: "تعلم البرمجة ببساطة مع Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={tajawal.className}>
        {/* شريط التنقل الثابت (Navbar) */}
        <nav className="bg-white border-b sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              {/* اللوجو */}
              <Link href="/" className="text-xl font-bold text-blue-600">
                🚀 منصة الدوال
              </Link>

              {/* الروابط الأساسية */}
              <div className="hidden md:flex space-x-reverse space-x-8 items-center">
                <Link href="/" className="text-gray-600 hover:text-blue-600 transition">
                  الرئيسية
                </Link>
                <Link href="/programming" className="text-gray-600 hover:text-blue-600 transition">
                  دروس البرمجة
                </Link>
                <Link href="/programming/functions" className="text-gray-600 hover:text-blue-600 transition text-sm">
                  شرح الدوال
                </Link>
                <Link href="/programming/quizze1" className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition text-sm font-bold">
                  ابدأ الاختبار
                </Link>
              </div>

              {/* أيقونة للجوال (تبسيطاً) */}
              <div className="md:hidden">
                <Link href="/programming" className="text-sm text-blue-600 font-bold">
                  القائمة
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* محتوى الصفحات */}
        <main>{children}</main>

        {/* تذييل الصفحة (Footer) */}
        <footer className="bg-gray-50 border-t py-8 mt-0"> 
          <div className="max-w-6xl mx-auto px-4 text-center text-gray-500">
            <div className="flex justify-center space-x-reverse space-x-6 mb-4">
              <Link href="/programming/functions" className="hover:underline text-sm">شرح المفهوم</Link>
              <Link href="/programming/impfunction" className="hover:underline text-sm">أهمية الدوال</Link>
              <Link href="/programming/quizzeall" className="hover:underline text-sm">الاختبارات</Link>
            </div>
            <p className="text-xs">جميع الحقوق محفوظة - مشروع الموقع التعليمي 2026</p>
          </div>
        </footer>
      </body>
    </html>
  );
}