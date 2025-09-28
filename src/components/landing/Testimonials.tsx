import { Star, Quote } from 'lucide-react'
import { testimonials } from '@/lib/dummy-data'

export default function Testimonials() {
  return (
    <div className="py-24 sm:py-32 bg-gray-50" id="testimonials">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-600">Testimonials</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Loved by users across Africa
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            See what our users are saying about VMAP and how it's helping them achieve their goals.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-sm ring-1 ring-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <Quote className="w-8 h-8 text-blue-600 mb-4" />
              
              <blockquote className="text-gray-900 mb-6">
                <p>"{testimonial.content}"</p>
              </blockquote>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-blue-600">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20">
          <div className="bg-white rounded-2xl p-8 shadow-sm ring-1 ring-gray-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">98%</div>
                <div className="text-sm text-gray-600">Customer Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">12.5K+</div>
                <div className="text-sm text-gray-600">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">45K+</div>
                <div className="text-sm text-gray-600">Vision Maps Created</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">15</div>
                <div className="text-sm text-gray-600">Countries</div>
              </div>
            </div>
          </div>
        </div>

        {/* Language Support */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Supporting Local Languages</h3>
            <p className="text-gray-600">VMAP works in the languages our users speak</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: 'English', code: 'EN' },
              { name: 'Hausa', code: 'HA' },
              { name: 'Yoruba', code: 'YO' },
              { name: 'Igbo', code: 'IG' },
              { name: 'Français', code: 'FR' },
              { name: 'Kiswahili', code: 'SW' }
            ].map((lang) => (
              <div key={lang.code} className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <span className="text-lg font-semibold text-blue-600">{lang.code}</span>
                </div>
                <div className="font-medium text-gray-900">{lang.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
