'use client';
import { useState } from 'react';
import template from '@/utils/template';
import { Search } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Page() {
  const [search, setSearch] = useState('');

  const filteredTempletes = template.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="p-5 mx-5 my-5 rounded-lg bg-slate-200 dark:bg-slate-800 flex flex-col justify-center items-center">
        <h1 className="text-xl">What would you like to create today?</h1>
        <div className="w-full flex justify-center">
          <div className="flex gap-1 items-center p-2 borader border-gray-300 dark:border-gray-700 shadow-lg rounded-md bg-transparent my-5 w-[50%]">
            <Search className="text-primary" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="w-full outline-none text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5 px-5">
        {filteredTempletes.map((item) => (
          <Link key={item.slug} href={`/dashboard/template/${item.slug}`}>
            <div className="p-5 shadow-md rounded-md border flex flex-col gap-3 cursor-pointer hover:scale-105 transform">
              <Image src={item.icon} alt={item.name} width={50} height={50} />
              <h2 className="font-medium text-lg">{item.name}</h2>
              <p>{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
