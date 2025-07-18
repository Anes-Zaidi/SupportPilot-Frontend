"use client";
import { FaComments, FaFileAlt, FaPhoneAlt } from "react-icons/fa";

const features = [
  {
    icon: <FaComments className="text-blue-600 w-8 h-8" />,
    title: "Automated DM Replies & Q&A",
    desc: "AI instantly responds to customer messages on WhatsApp, Instagram, and Facebook, answering questions 24/7 and improving satisfaction.",
  },
  {
    icon: <FaFileAlt className="text-blue-600 w-8 h-8" />,
    title: "AI Order Taking & Google Sheets Sync",
    desc: "Seamlessly collect orders from DMs and automatically log them in Google Sheets for easy management and tracking.",
  },
  {
    icon: <FaPhoneAlt className="text-blue-600 w-8 h-8" />,
    title: "AI Phone Call Order Confirmation",
    desc: "Our AI can call customers to confirm their orders, reducing manual work and increasing conversion rates.",
  },
];

export default function Features() {
  return (
    <section className="w-full py-16 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">AI Customer Service Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-blue-50 rounded-xl p-8 flex flex-col items-center text-center shadow hover:shadow-md transition">
              <div className="mb-4">{f.icon}</div>
              <h3 className="text-xl text-gray-900 font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8 text-blue-600 font-medium">
          And much more &mdash; discover all our AI solutions for business automation!
        </div>
      </div>
    </section>
  );
} 