"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function QuizOne() {
const questions = [
  {
    q: "ما هي الكلمة المحجوزة لتعريف دالة في JavaScript؟",
    options: ["var", "function", "let", "const"],
    answer: "function"
  },
  {
    q: "ما الفائدة الأساسية من استخدام الدوال في البرمجة؟",
    options: ["زيادة حجم الكود", "تنظيم الكود وإعادة استخدامه", "إبطاء البرنامج", "حذف المتغيرات"],
    answer: "تنظيم الكود وإعادة استخدامه"
  },
  {
    q: "أي من التالي يُستخدم لإرجاع قيمة من الدالة؟",
    options: ["return", "print", "log", "break"],
    answer: "return"
  },
  {
    q: "كيف تساعد الدوال في تقليل تكرار الكود؟",
    options: ["بكتابة نفس الكود كل مرة", "بإعادة استدعاء نفس الدالة", "بحذف الكود", "باستخدام متغيرات فقط"],
    answer: "بإعادة استدعاء نفس الدالة"
  },
  {
    q: "ما اسم الدالة في الكود التالي: function calc(x, y) {} ؟",
    options: ["function", "calc", "x", "y"],
    answer: "calc"
  },
  {
    q: "ما اسم الجزء الذي يحتوي على أوامر الدالة؟",
    options: ["parameters", "arguments", "body", "name"],
    answer: "body"
  },
  {
    q: "ما هي القيم التي يتم تمريرها إلى الدالة عند استدعائها؟",
    options: ["parameters", "arguments", "variables", "constants"],
    answer: "arguments"
  },
  {
    q: "لماذا تعتبر الدوال مهمة في المشاريع الكبيرة؟",
    options: ["تجعل الكود عشوائي", "تقسم البرنامج إلى أجزاء صغيرة", "تزيد الأخطاء", "تلغي الحاجة للكود"],
    answer: "تقسم البرنامج إلى أجزاء صغيرة"
  },
  {
    q: "ما تأثير استخدام الدوال على صيانة الكود؟",
    options: ["يجعلها أصعب", "يجعلها أسهل", "لا يؤثر", "يحذف الأخطاء"],
    answer: "يجعلها أسهل"
  },
  {
    q: "ما الفائدة من تسمية الدوال بأسماء واضحة؟",
    options: ["لزيادة التعقيد", "لتسهيل فهم الكود", "لتقليل السرعة", "لا فائدة"],
    answer: "لتسهيل فهم الكود"
  }
];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleAnswer = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
      setFeedback("إجابة صحيحة! 🎉");
    } else {
      setFeedback("إجابة خاطئة! ❌");
    }

    setTimeout(() => {
      setFeedback("");
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center p-4" dir="rtl">
<div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
  {!showResult ? (
    <div>
      {/* تم تغيير اللون هنا إلى text-black */}
      <span className="text-black font-bold">السؤال {currentQuestion + 1}/{questions.length}</span>
      
      {/* العنوان أصلاً غامق ولكن للتأكيد نستخدم text-black */}
      <h2 className="text-xl mt-4 mb-6 text-black">{questions[currentQuestion].q}</h2>
      
      <div className="space-y-3">
        {questions[currentQuestion].options.map((opt) => (
          <button
            key={opt}
            onClick={() => handleAnswer(opt)}
            
            className="w-full text-right p-4 rounded-xl border border-gray-200 hover:bg-purple-50 transition text-black"
          >
            {opt}
          </button>
        ))}
      </div>
      
      {/* تم تغيير لون التغذية الراجعة إلى text-black */}
      {feedback && <p className="mt-4 text-center font-bold animate-bounce text-black">{feedback}</p>}
    </div>
  ) : (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4 text-black">النتيجة النهائية 🏆</h2>
      
      {/* تم تغيير لون النتيجة الكبيرة إلى text-black */}
      <p className="text-5xl font-black text-black mb-6">{score} / {questions.length}</p>
      
      <Link href="/programming" className="block bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700">
        العودة للرئيسية
      </Link>
    </div>
  )}
</div>
    </div>
  );
}