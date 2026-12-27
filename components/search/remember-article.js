'use client';
import { useEffect } from 'react';
import { addRead } from '@/lib/site-search';

// On every published article: keeps its title in this reader's own browser, for
// "Articles you read" on the home page, the Journal and /search.
export default function RememberArticle({ href, title }) {
  useEffect(() => { addRead(href, title); }, [href, title]);
  return null;
}
