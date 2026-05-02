import Link from 'next/link';

export default function FunctionsLesson() {
  return (
    <div className="min-h-screen bg-white p-8 max-w-4xl mx-auto" dir="rtl">

      <section className="space-y-8 text-lg leading-relaxed text-gray-700">
<div className="bg-blue-50 p-6 rounded-lg border-r-4 border-blue-500">
    <h2 className="text-xl font-bold mb-2 text-blue-800">تعريف الدالة:</h2>
    <p>الدالة هي عبارة عن "صندوق" يحتوي على كود برمجي يقوم بمهمة محددة. نستدعي هذا الصندوق كلما احتجنا لتنفيذ تلك المهمة بدلاً من كتابة الكود مرة أخرى.</p>
  </div>

  {/* شرح فلسفة الدوال */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
      <h3 className="font-bold text-gray-800 mb-2 underline decoration-blue-500">مبدأ "لا تكرر نفسك" (DRY):</h3>
      <p className="text-base text-gray-600">
        بدلاً من كتابة كود حساب الضريبة 10 مرات في موقعك، تكتبه مرة واحدة داخل دالة، وتستدعيها باسمها فقط. هذا يجعل الكود أنظف وأسهل في التعديل.
      </p>
      </div>
    </div>

        {/* --- قسم الصور الجديد --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
          <div className="rounded-xl overflow-hidden border-2 border-gray-100 shadow-sm">
            {/* ضع رابط الصورة الأولى في src */}
            <img src="\image\images (3).jpeg" alt="توضيح الدوال 1" className="w-full h-auto object-cover" />
            <p className="text-sm text-center p-2 bg-gray-50 text-gray-500">توضيح مرئي لمفهوم الدالة</p>
          </div>
          <div className="rounded-xl overflow-hidden border-2 border-gray-100 shadow-sm">
            {/* ضع رابط الصورة الثانية في src */}
            <img src="\image\b3c92932805ba38f70b55c6a634dbd21.jpg" alt="توضيح الدوال 2" className="w-full h-auto object-cover" />
            <p className="text-sm text-center p-2 bg-gray-50 text-gray-500">مثال عملي على سير البيانات</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold">أنواع الدوال:</h2>
        
        <div className="space-y-6">
          <div className="p-4 bg-gray-100 rounded-md">
            <h3 className="font-bold mb-2">1. دالة بسيطة (بدون مدخلات):</h3>
            <pre className="bg-gray-800 text-yellow-400 p-4 rounded dir-ltr text-left">
              {`function sayHello() {
  console.log("مرحباً بك!");
}`}
            </pre>
          </div>

          <div className="p-4 bg-gray-100 rounded-md">
            <h3 className="font-bold mb-2">2. دالة بمدخلات (Parameters):</h3>
            <pre className="bg-gray-800 text-yellow-400 p-4 rounded dir-ltr text-left">
              {`function greet(name) {
  console.log("مرحباً " + name);
}`}
            </pre>
          </div>

          <div className="p-4 bg-gray-100 rounded-md">
            <h3 className="font-bold mb-2">3. دالة تُرجع قيمة (Return):</h3>
            <pre className="bg-gray-800 text-yellow-400 p-4 rounded dir-ltr text-left">
              {`function sum(a, b) {
  return a + b;
}`}
            </pre>
          </div>
        </div>

        {/* --- قسم الفيديو الجديد --- */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">فيديو تعليمي:</h2>
          <div className="relative w-full pb-[56.25%] h-0 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
            {/* استبدل الـ ID (مثل VIDEO_ID) بمعرف الفيديو الخاص بك من يوتيوب */}
            <iframe 
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/t6qw8_G0JxA" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>

      </section>
    </div>
  );
}