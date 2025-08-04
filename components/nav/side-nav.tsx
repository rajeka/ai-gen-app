'use client';
import {
  LayoutDashboard,
  FileClock,
  WalletCards,
  Settings,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Usage from './usage';
import SignUpModal from '@/components/modal/sign-up-modal';

export default function SideNav() {
  const path = usePathname();
  const menu = [
    {
      name: 'Dashboard',
      icon: LayoutDashboard,
      path: '/dashboard',
    },
    {
      name: 'history',
      icon: FileClock,
      path: '/dashboard/history',
    },
    {
      name: 'Billing',
      icon: WalletCards,
      path: '/dashboard/billing',
    },
    {
      name: 'Settings',
      icon: Settings,
      path: '/dashboard/settings',
    },
  ];
  return (
    <div className="flex flex-col h-full">
      <ul className="flex-1 space-y-2">
        {menu.map((item, index) => (
          <li
            key={index}
            className={`
            ${
              path === item.path
                ? 'bg-primary text-white dark:text-gray-700'
                : 'hover:bg-primary hover:text-white'
            } flex m-2 mr-2 p-2 rounded-lg cursor-pointer`}
          >
            <div className="flex justify-center items-center md:justify-start w-full">
              <Link href={item.path} className="flex">
                <item.icon /> {/* yaw gusswb xkAA RI  */}
                <span className="ml-2 hidden md:inline">{item.name}</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <div className="pb-20 mt-auto">
        <Usage />
        <SignUpModal />
      </div>
    </div>
  );
}
