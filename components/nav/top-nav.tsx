'use client';
import {
  // ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
  useUser,
} from '@clerk/nextjs';
import Link from 'next/link';
import Image from 'next/image';
import { ModeToggle } from './mode-toggle';
import { Toaster } from 'react-hot-toast';
import { useUsage } from '@/context/usage';

export default function TopNav() {
  const { isSignedIn, user } = useUser();
  const { subscribed } = useUsage();
  console.log(isSignedIn, user);
  return (
    <>
      <nav className="flex justify-between  items-center p-2 shadow bg-purple-500 ">
        <Toaster />
        <Link href="/">
          <Image
            src="/aiLogo.png"
            alt="AI Logo"
            width={50}
            height={50}
            className="cursor-pointer bg-transparent"
          />
        </Link>
        {!subscribed && (
          <span className="pt-0 text-xs font-bold text-white">
            <Link href="/membership">🔥Try for free or join $9.99/month</Link>
          </span>
        )}
        {isSignedIn && (
          <Link
            href="/dashboard"
            className="text-xl rounded-lg px-2 py-1 font-medium text-white bg-violet-500"
          >
            Your AI
          </Link>
        )}
        <div className="flex items-center">
          <SignedOut>
            <SignInButton forceRedirectUrl="/dashboard">
              <button
                className="bg-violet-500 hover:bg-violet-800 text-white rounded-lg mr-3
               font-medium text-sm sm:text-base  py-1 sm:px-5 md:px-2 md:py-2
               cursor-pointer"
              >
                Sign In
              </button>
            </SignInButton>
            <SignUpButton forceRedirectUrl="/dashboard">
              <button
                className="bg-violet-500 hover:bg-violet-800 text-white rounded-lg
               font-medium text-sm sm:text-base py-1 sm:px-5 md:px-2 md:py-2 
               cursor-pointer"
              >
                Sign Up
              </button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <span className="mr-3 font-medium">
              {user?.primaryEmailAddress?.emailAddress}
            </span>
            <UserButton />
          </SignedIn>
          <div className="mx-2">
            <ModeToggle />
          </div>
        </div>
      </nav>
    </>
  );
}
