import React from 'react';
import { Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  text: string;
  grade: string;
  avatar: string;
}

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow relative">
      <Quote className="absolute top-4 right-4 h-8 w-8 text-red-100" />
      <div className="flex items-center mb-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover mr-3"
        />
        <div>
          <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
          <p className="text-sm text-gray-500">{testimonial.grade}</p>
        </div>
      </div>
      <p className="text-gray-600 italic">{testimonial.text}</p>
    </div>
  );
};

export default TestimonialCard;