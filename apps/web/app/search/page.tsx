'use client';

import { useState } from 'react';

export default function SearchPage() {
  const [q, setQ] = useState('');
  const [results, setResults] = useState<any[]>([]);

  async function search() {
    const res = await fetch(`http://localhost:3001/nodes/search?q=${encodeURIComponent(q)}`);
    if (res.ok) setResults(await res.json());
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Search Nodes</h1>
      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded flex-1"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search..."
        />
        <button onClick={search} className="bg-blue-600 text-white px-4 py-2 rounded">
          Search
        </button>
      </div>
      <ul className="space-y-2">
        {results.map((node: any) => (
          <li key={node.id} className="border p-3 rounded">
            <a href={`/nodes/${node.id}`} className="text-blue-600 hover:underline">
              {node.title}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
