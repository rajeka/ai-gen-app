import React from 'react';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import SignInModal from '@/components/modal/sign-in-modal';
import PromoCard from '@/components/cards/promo-card';

export default function Home() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600">
        <div className="relative bg-cover bg-center  bg-[url('/background.jpg')] h-[50vh]">
          {/*  style={{ backgroundImage: 'url("/background.jpg")', height: '50vh' }} */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#010818] z-0"></div>

          <div className="relative z-10 flex items-center justify-center h-full">
            <div className="text-center">
              <SignInModal />

              <h1 className="text-7xl font-bold bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-4">
                AI Content Generator
              </h1>
              <p className="text-white mb-5">
                Generate AI content for your blog, website, or social media with
                a single click and more
              </p>
              <Link href="/dashboard">
                <Button variant="outline">Get started</Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="py-10 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              <PromoCard
                title="Extensive Template library"
                description="Choose from a wide range of templates for your content needs"
                link="/dashboard"
              />
              <PromoCard
                title="SEO Optimized content"
                description="Get SEO optimized site for blog posts"
                link="/dashboard"
              />
              <PromoCard
                title="Social Media Posts"
                description="This is effective social media post"
                link="/dashboard"
              />
              <PromoCard
                title="AI content generator"
                description="This allows to create AI content you deserve."
                link="/dashboard"
              />
            </div>
          </div>
        </div>
        <footer className="py-4 text-center border-t-2">
          <p className="text-sm text-gray-800">
            &copy; {new Date().getFullYear()} AI Content Generator. All rights
            reserved.
          </p>
        </footer>
      </div>
    </>
  );
}
