'use client';
import { useUsage } from '@/context/usage';
import { SignInButton, useUser } from '@clerk/nextjs';
import { Divide } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { createCheckoutSession } from '@/actions/stripe';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { Loader2Icon } from 'lucide-react';

export default function PlanCard({
  name,
  image,
}: {
  name: string;
  image: string;
}) {
  // state
  const [loading, setLoading] = useState(false);

  const { isSignedIn, isLoaded } = useUser();
  const router = useRouter();
  const membershipName = `${name} Membership`;
  const isFreeMembership = () => membershipName.includes('Free');

  const handleCheckout = async () => {
    if (isFreeMembership()) {
      router.push('/dashboard');
      return;
    } else {
      setLoading(true);
      try {
        const response = await createCheckoutSession();
        const { url, error } = response;
        if (error) {
          toast.error(error);
          return;
        }
        if (url) {
          window.location.href = url;
        }
      } catch (err: any) {
        toast.error('An unexpected error occured, please try again later.');
      } finally {
        setLoading(false);
      }
    }
  };
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg m-4 border">
      <Image
        width={100}
        height={100}
        className="m-5 mx-auto"
        src={image}
        alt={membershipName.toLowerCase()}
      />
      <div className="px-6 py-4">
        <div className="font-bold txt-xl mb-2">{membershipName}</div>
        <p className="text-gray-700 dark:text-gray-300 text-base">
          Enjoy{' '}
          {isFreeMembership()
            ? 'limited AI generated content for just $0.00'
            : 'Unlimited AI generated content forever for just $9.99/month'}
        </p>
        <ul className="m-5">
          <li>✌️ {isFreeMembership() ? '' : 'Un'}limited word generation</li>
          <li>🧠 Advance AI features</li>
          <li>⚡Faster processing times</li>
          <li>
            🏆{isFreeMembership() ? 'Limited' : 'Priority'} customer support
          </li>
        </ul>
      </div>
      {loading ? (
        <div className="px-5 pb-10">
          <Button disabled={loading}>
            <Loader2Icon className="animate-spin mr-28" /> Processing
          </Button>
        </div>
      ) : !isLoaded ? (
        ''
      ) : !isSignedIn ? (
        <div className="px-5 pb-10">
          <Button>
            <SignInButton />
          </Button>
        </div>
      ) : (
        <div className="px-5 pb-10">
          <Button onClick={handleCheckout}>Get Started</Button>
        </div>
      )}
    </div>
  );
}
