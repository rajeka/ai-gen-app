import { useUsage } from '@/context/usage';
import { Divide } from 'lucide-react';
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function SignUpModal() {
  const { openModal, setOpenModal } = useUsage();
  return (
    <Dialog
      open={openModal}
      onOpenChange={() =>
        openModal ? setOpenModal(!openModal) : setOpenModal(openModal)
      }
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>🚀 Unlock unlimited AI-Posered content</DialogTitle>
          <DialogDescription>
            <p className="mb-5">
              You have generated 10,000 words with our AI tool.
              <br />
              😔 Sorry, You have reached the limit of AI-Powered content.
            </p>
            <p>
              Ready to take your content creation to the next leve? Upgrade to a
              paid plan and enjoy!
            </p>
            <ul className="m-5">
              <li>✌️Unlimited word generation</li>
              <li>🧠 Advance AI features</li>
              <li>⚡Faster processing times</li>
              <li>🏆Priority customer support</li>
            </ul>
            <p>
              Don't let your creativity hit a wall. Upgrade now and keep the
              ideas flowing!
            </p>
            <div className="m-5 text-center">
              <Link href="/membership">
                <Button>Join Membership</Button>
              </Link>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
