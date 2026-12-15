import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { AdminDataAlert, AdminPageHeader } from '@/components/admin/primitives';
import { loadAdmin } from '@/components/admin/data';
import { getBlog } from '@/lib/blog-live';
import { getStoredPost } from '@/lib/db/blog';
import { privateMetadata } from '@/lib/seo/metadata';
import { site } from '@/lib/site';
import { BlogEditor } from '../BlogEditor';
import { categoryNames } from '../categories';

export const metadata: Metadata = privateMetadata('Edit article', 'Edit a blog article.');

export default async function EditBlogPostPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const result = await loadAdmin(() => getStoredPost(slug));

  if (!result.data) {
    if (result.configured && !result.error) notFound();
    return <AdminDataAlert configured={result.configured} error={result.error} what="This article" />;
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader title={result.data.title || 'Untitled article'} description={`/${slug}`} />
      <BlogEditor
        initial={result.data}
        categories={categoryNames(await getBlog())}
        siteUrl={site.url}
      />
    </div>
  );
}
