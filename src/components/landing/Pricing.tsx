'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Check, X, Crown, Star, ArrowRight } from 'lucide-react'
import { pricingPlans } from '@/lib/dummy-data'

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false)

  const getPrice = (plan: typeof pricingPlans[0]) => {
    if (plan.id === 'free') return 0
    const basePrice = plan.price
    return isAnnual ? Math.round(basePrice * 10) : basePrice // 2 months free for annual
  }

  const getPeriod = (plan: typeof pricingPlans[0]) => {
    if (plan.id === 'free') return ''
    return isAnnual ? '/year' : '/month'
  }

  return (
    <div className="py-24 sm:py-32" id="pricing">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-600">Pricing</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Choose the plan that works for you
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Start free and upgrade as you grow. All plans include our core features with no hidden fees.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="mt-12 flex justify-center">
          <div className="bg-gray-100 rounded-lg p-1 flex">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                !isAnnual 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors relative ${
                isAnnual 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Annual
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-2xl p-8 shadow-sm ring-1 ${
                plan.popular 
                  ? 'ring-blue-600 bg-blue-50' 
                  : 'ring-gray-200 bg-white'
              } relative`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center gap-3 mb-4">
                  {plan.id === 'enterprise' && <Crown className="w-6 h-6 text-yellow-500" />}
                  <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
                </div>
                
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold text-gray-900">
                      ₦{getPrice(plan).toLocaleString()}
                    </span>
                    <span className="text-lg text-gray-600">{getPeriod(plan)}</span>
                  </div>
                  {isAnnual && plan.id !== 'free' && (
                    <p className="text-sm text-green-600 mt-1">
                      Save ₦{(plan.price * 2).toLocaleString()} per year
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Limits */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Plan Limits</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-600">Maps:</span>
                      <span className="ml-2 font-medium">
                        {plan.limits.maps === -1 ? 'Unlimited' : plan.limits.maps}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Collaborators:</span>
                      <span className="ml-2 font-medium">
                        {plan.limits.collaborators === -1 ? 'Unlimited' : plan.limits.collaborators}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Storage:</span>
                      <span className="ml-2 font-medium">{plan.limits.storage}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Exports:</span>
                      <span className="ml-2 font-medium">
                        {plan.limits.exports === -1 ? 'Unlimited' : plan.limits.exports}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Link href={plan.id === 'enterprise' ? '/contact' : '/auth/register'}>
                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-blue-600 hover:bg-blue-700' 
                        : plan.id === 'free'
                        ? 'bg-gray-900 hover:bg-gray-800'
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                
                {plan.id === 'free' && (
                  <p className="text-center text-sm text-gray-500 mt-3">
                    No credit card required
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise CTA */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <Crown className="w-12 h-12 mx-auto mb-6 text-yellow-400" />
              <h3 className="text-2xl font-bold mb-4">Need something custom?</h3>
              <p className="text-lg mb-8 opacity-90">
                Our Enterprise plan includes white-label deployment, custom integrations, 
                and dedicated support for large organizations and government agencies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-gray-900">
                    Contact Sales
                  </Button>
                </Link>
                <Link href="/demo">
                  <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                    Schedule Demo
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Pricing FAQ</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-6 shadow-sm ring-1 ring-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">Can I change plans anytime?</h4>
              <p className="text-gray-600">Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm ring-1 ring-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">What payment methods do you accept?</h4>
              <p className="text-gray-600">We accept all major credit cards, bank transfers, and mobile money payments.</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm ring-1 ring-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">Is there a free trial?</h4>
              <p className="text-gray-600">Yes, all paid plans come with a 14-day free trial. No credit card required.</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm ring-1 ring-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">Do you offer discounts for NGOs?</h4>
              <p className="text-gray-600">Yes, we offer special pricing for registered NGOs and educational institutions.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
