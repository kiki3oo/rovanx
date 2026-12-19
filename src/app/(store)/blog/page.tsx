import { buildMetadata } from "@/lib/seo";
import { BlogListView } from "@/components/store/blog-list-view";
import { BLOG_POSTS } from "@/lib/blog-data";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "دليل ومقالات الصحة والحيوية الذكورية | Blog ROVANX Maroc",
  description: "مقالات حول الطاقة والحيوية عند الرجال، صحة البروستاتا، النباتات التقليدية، نمط الحياة، ودليل الشراء السري والدفع عند الاستلام بالمغرب.",
  path: "/blog"
});

export default function BlogPage() {
  return <BlogListView posts={BLOG_POSTS} />;
}
