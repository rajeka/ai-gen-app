'use client';
import { runAi } from '@/actions/ai';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Markdown from 'react-markdown';
import { Divide } from 'lucide-react';

export default function Page() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState('');
  const [query, setQuery] = useState('');

  const handleClick = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await runAi(query);
      setResponse(data!);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="m-5">
      <form onSubmit={handleClick}>
        <Input
          type="text"
          className="mb-5 font-bold"
          placeholder="Ask me any thing!"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button type="submit">Generate with AI</Button>
      </form>
      {loading ? (
        <div className="text-lg font-bold">Loading...</div>
      ) : (
        response && (
          <Card className="mt-5">
            <CardHeader>
              <CardTitle className="text-white bg-red-800 p-2 rounded-md w-full md:w-1/2 lg:w-1/3">
                AI Response
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Markdown>{response}</Markdown>
            </CardContent>
          </Card>
        )
      )}
    </div>
  );
}
