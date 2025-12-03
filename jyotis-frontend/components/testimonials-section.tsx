
import { Quote, Star } from "lucide-react"

const TESTIMONIALS = [
  {
    id: 1,
    text: "The online pooja service was incredibly convenient and authentic. The pandit ji was very knowledgeable.",
    author: "Rahul S.",
    role: "Bangalore"
  },
  {
    id: 2,
    text: "The Jyotish consultation provided valuable insights for my career decisions. Highly recommended!",
    author: "Priya M.",
    role: "Mumbai"
  },
  {
    id: 3,
    text: "Booking a pandit for our Griha Pravesh was so easy. Everything was managed perfectly on time.",
    author: "Amit K.",
    role: "Delhi"
  }
];

export const TestimonialsSection = () => {
  return (
    <div className="py-20 bg-orange-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Devotees Say</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10">
              <div className="flex gap-1 text-yellow-400 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-orange-50 text-lg mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-orange-400 flex items-center justify-center font-bold text-orange-950">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className="font-bold">{t.author}</div>
                  <div className="text-xs text-orange-200">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
