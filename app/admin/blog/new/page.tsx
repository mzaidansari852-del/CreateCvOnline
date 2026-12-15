import type { Metadata } from 'next';

import { AdminPageHeader } from '@/components/admin/primitives';
import { getBlog } from '@/lib/blog-live';
import { privateMetadata } from '@/lib/seo/metadata';
import { site } from '@/lib/site';
import { BlogEditor } from '../BlogEditor';
import { categoryNames } from '../categories';

export const metadata: Metadata = privateMetadata('New article', 'Write a blog article.');

export default async function NewBlogPostPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="New article"
        description="Save a draft as often as you like; nothing is public until you press Publish."
      />
      <BlogEditor initial={null} categories={categoryNames(await getBlog())} siteUrl={site.url} />
    </div>
  );
}
