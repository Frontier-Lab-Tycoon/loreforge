export interface Node {
  id: string;
  slug: string;
  title: string;
  type: string;
  status: string;
  visibility: string;
  summary: string | null;
  content: string | null;
  authors: string[];
  tags: string[];
  canonical: boolean;
  sourceRefs: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Edge {
  id: string;
  fromId: string;
  toId: string;
  type: string;
  weight: number;
  createdAt: string;
}
