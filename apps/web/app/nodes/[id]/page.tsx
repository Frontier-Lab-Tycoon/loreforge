import { api } from '@/lib/api';
import { Node } from '@/types';

export default async function NodePage({ params }: { params: { id: string } }) {
  const res = await api.nodes.get(params.id);
  const node: Node = res.data;

  return (
    <main className="p-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-2">{node.title}</h1>
      <div className="text-sm text-gray-500 mb-4">
        {node.type} · {node.status}
      </div>
      <p className="text-gray-700 whitespace-pre-wrap">{node.content ?? '(No content)'}</p>
    </main>
  );
}
