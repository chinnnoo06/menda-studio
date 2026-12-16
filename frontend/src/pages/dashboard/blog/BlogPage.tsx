import { COMPANY } from '@/utils/data/panel/company';
import { getBlog } from '@/utils/data/panel/blog';
import { usePanelExample } from '@/utils/data/panel/useExample';
import { Blog } from '@/components/dashboard/blog/Blog';
import { BlogSkeleton } from '@/components/dashboard/blog/BlogSkeleton';
import { NotFoundPage } from '@/pages/dashboard/NotFoundPage';

export const BlogPage = () => {
  const { period, example, loading } = usePanelExample();
  // Solo existe si el admin activó el blog para la empresa.
  if (!COMPANY.hasBlog) return <NotFoundPage />;
  return (
    <>
      <title>Blog | Menda Panel</title>
      {loading ? <BlogSkeleton /> : <Blog data={getBlog(period, example)} />}
    </>
  );
};
