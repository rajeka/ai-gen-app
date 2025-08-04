'use client';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Loader2Icon, Copy } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import template from '@/utils/template';
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { runAi } from '@/actions/ai';
import '@toast-ui/editor/dist/toastui-editor.css';
import { Editor } from '@toast-ui/react-editor';
import toast from 'react-hot-toast';
import { saveQuery } from '@/actions/ai';
import { useUser } from '@clerk/nextjs';
import { Template } from '@/utils/types';
import { useUsage } from '@/context/usage';

// interface PageProps {
//   params: { slug: string }; // params is now a Promise
// }
export default function Page({
  params,
}: {
  params: Promise<{ slug: string }>; // Type params as a Promise
}) {
  const [query, setQuery] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  // ref
  const editorRef = React.useRef<any>(null);
  const { fetchUsage, subscribed, count } = useUsage();
  const { user } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress || '';

  useEffect(() => {
    if (content) {
      const editorInstance = editorRef.current.getInstance();
      editorInstance.setMarkdown(content);
    }
  }, [content]);
  ///: { params: { slug: string } }
  //const resolvedParams = params; // Await the promise to access the slug
  const { slug } = React.use(params); //resolvedParams;
  //const { slug } = params;
  const t = template.find((item) => item.slug === slug) as Template;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data = await runAi(t.aiPrompt + query);
      setContent(data!);
      await saveQuery(t, email, query, data!);
      fetchUsage();
    } catch (error) {
      setContent('An Error occured. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // const handleChange = (
  //   e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  // ) => {
  //   e.preventDefault();
  //   console.log(e.target.value);
  // };
  const handleCopy = async () => {
    const editorInstance = editorRef.current.getInstance();
    const c = editorInstance.getMarkdown();
    try {
      await navigator.clipboard.writeText(c);
      toast.success('Content copied to clipboard.');
    } catch (err) {
      toast.error('An error occured. Please try again.');
    }
  };
  return (
    <div>
      <div className="flex justify-between my-2 mx-1">
        <Link href="/dashboard">
          <Button>
            <ArrowLeft />
            <span className="ml-2">Back</span>
          </Button>
        </Link>
        <Button onClick={handleCopy}>
          <Copy />
          <span className="ml-2">Copy</span>
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 px-1 ">
        <div className="col-span-1 bg-slate-100 dark:bg-slate-900 rounded-md border p-5">
          <div className="flex flex-col gap-3">
            <Image src={t.icon} alt={t.name} width={50} height={50} />
            <h2 className="font-medium text-lg">{t.name}</h2>
            <p className="text-gray-500">{t.desc}</p>
          </div>

          <form className="mt-6" onSubmit={handleSubmit}>
            {t.form.map((it) => (
              <div className="my-2 flex flex-col gap-2 mb-7">
                <label htmlFor={it.name} className="font-bold pb-5">
                  {it.label}
                </label>
                {it.field === 'input' ? (
                  <Input
                    name={it.name}
                    onChange={(e) => setQuery(e.target.value)}
                    required={it.required}
                  />
                ) : (
                  <Textarea
                    name={it.name}
                    onChange={(e) => setQuery(e.target.value)}
                    required={it.required}
                    className="h-40"
                  />
                )}
              </div>
            ))}
            <Button
              type="submit"
              className="w-full py-6"
              disabled={
                loading ||
                (!subscribed &&
                  count >=
                    Number(process.env.NEXT_PUBLIC_FREE_TIER_USAGE_LIMIT))
              }
            >
              {loading ? (
                <Loader2Icon className="animate-spin mr-2" />
              ) : (
                'Generate Content'
              )}
            </Button>
          </form>
        </div>
        <div className="col-span-2">
          <Editor
            ref={editorRef}
            initialValue="Generated content will appear here."
            previewStyle="vertical"
            height="600px"
            initialEditType="wysiwyg"
            useCommandShortcut={true}
            // onChange={() =>
            //   setContent(editorRef.current.getInstance().getMarkdown())
            // }
          />
        </div>
      </div>
    </div>
  );
}
