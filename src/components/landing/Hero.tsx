'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Play, ArrowRight, Star, Users, Globe, Zap, X, Award, Sparkles } from 'lucide-react'
import { stats } from '@/lib/dummy-data'

export default function Hero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  return (
    <div className="relative isolate px-6 lg:px-8">
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
      
      <div className="mx-auto max-w-7xl py-32 pt-0 sm:py-48 pt-0 lg:py-0 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column - Content (6 columns) */}
          <div className="lg:col-span-6">
            {/* Badge */}
            <div className="mb-8 flex justify-start lg:justify-start">
              <div className="relative rounded-full px-4 py-2 text-sm leading-6 text-gray-600 border border-gray-200 bg-white/80 backdrop-blur-sm">
                <span className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#F9A826]" />
                  Trusted by {stats.users.toLocaleString()}+ users across {stats.countries} countries
                </span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl text-left">
              Turn Your{' '}
              <span className="text-[#00726C]">
                Vision
              </span>{' '}
              Into Reality
            </h1>
            
            <p className="mt-6 text-lg leading-8 text-gray-600 text-left">
              VMAP is the visual planning platform that helps individuals, families, businesses, and communities 
              create, share, and achieve their goals. With support for multiple languages and voice input, 
              planning is accessible to everyone.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex items-center justify-start gap-x-6">
              <Link href="/auth/register">
                <Button size="lg" className="bg-[#00726C] hover:bg-[#00534E] text-white">
                  Start Planning Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              
              <button
                onClick={() => setIsVideoPlaying(true)}
                className="flex items-center gap-2 text-sm font-semibold leading-6 text-gray-900 hover:text-[#00726C] transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                  <Play className="h-4 w-4 text-gray-900" />
                </div>
                Watch Demo
              </button>
            </div>

            {/* Features Pills */}
            <div className="mt-12 flex flex-wrap justify-start gap-4">
              <div className="flex items-center gap-2 bg-[#FFF8E7] rounded-lg px-4 py-2 border border-[#F9A826] shadow-sm">
                <Sparkles className="w-4 h-4 text-[#F9A826]" />
                <span className="text-sm font-medium text-gray-700">AI-Powered</span>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 border border-[#00726C] shadow-sm">
                <Globe className="w-4 h-4 text-[#00726C]" />
                <span className="text-sm font-medium text-gray-700">6 Languages</span>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 border border-[#00726C] shadow-sm">
                <Users className="w-4 h-4 text-[#00726C]" />
                <span className="text-sm font-medium text-gray-700">Team Collaboration</span>
              </div>
            </div>
          </div>

          {/* Right Column - Hero Image (6 columns) */}
          <div className="lg:col-span-6">
            <div className="relative">
              <Image
                src="/hero-2nd.svg"
                alt="VMAP Visual Planning Platform"
                width={600}
                height={500}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image/Demo */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="aspect-video bg-gray-50 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-4 overflow-hidden">
                  <Image
                    src="/Vshare-02.png"
                    alt="Vshare Logo"
                    width={80}
                    height={80}
                    className="object-contain w-full h-full"
                    priority
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Interactive Vision Map</h3>
                <p className="text-gray-600">Drag, drop, and connect your goals visually</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-20">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">{stats.users.toLocaleString()}+</div>
            <div className="text-sm text-gray-600">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">{stats.maps.toLocaleString()}+</div>
            <div className="text-sm text-gray-600">Vision Maps</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">{stats.countries}</div>
            <div className="text-sm text-gray-600">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">{stats.satisfaction}%</div>
            <div className="text-sm text-gray-600">Satisfaction</div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoPlaying && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl mx-4">
            <button
              onClick={() => setIsVideoPlaying(false)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
              <div className="text-center text-white">
                <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Demo Video Coming Soon</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
