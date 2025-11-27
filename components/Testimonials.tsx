import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Nebula AI completely transformed how we handle customer support. The response accuracy is unmatched.",
    author: "Sarah Jenkins",
    role: "CTO at TechFlow",
    image: "https://picsum.photos/100/100?random=1",
  },
  {
    quote: "The integration was seamless. We went from zero to production in less than a week. Incredible developer experience.",
    author: "Michael Chen",
    role: "Lead Engineer at DataStack",
    image: "https://picsum.photos/100/100?random=2",
  },
  {
    quote: "Scalability was our biggest concern, but Nebula handled our Black Friday traffic without a single hiccup.",
    author: "Elena Rodriguez",
    role: "Product Manager at ShopScale",
    image: "https://picsum.photos/100/100?random=3",
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-slate-950 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-16">
          Trusted by developers worldwide
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div key={index} className="flex flex-col bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-sm relative">
                {/* Decoration */}
                <div className="absolute top-0 right-0 p-6 opacity-20 text-brand-500">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14.017 21L14.017 18C14.017 16.0547 14.8055 15.0838 16.383 15.0838C17.9605 15.0838 18.749 16.0547 18.749 18L18.749 21H23V14.9961C23 12.0129 21.0547 10.0215 17.164 10.0215V7.97852H13.043V14.9961H14.017V21ZM5.0166 21L5.0166 18C5.0166 16.0547 5.80514 15.0838 7.38268 15.0838C8.96022 15.0838 9.74876 16.0547 9.74876 18L9.74876 21H14V14.9961C14 12.0129 12.0547 10.0215 8.16396 10.0215V7.97852H4.04297V14.9961H5.0166V21Z"/>
                    </svg>
                </div>

              <div className="flex-1 mb-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 italic text-lg leading-relaxed">"{item.quote}"</p>
              </div>

              <div className="flex items-center gap-4 mt-auto">
                <img
                  src={item.image}
                  alt={item.author}
                  className="h-12 w-12 rounded-full border-2 border-brand-500/20"
                />
                <div>
                  <h4 className="text-white font-semibold">{item.author}</h4>
                  <p className="text-slate-500 text-sm">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};