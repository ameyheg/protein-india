import { blogPosts } from "@/data/blog";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { constructMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return constructMetadata({ title: "Post Not Found" });
  return constructMetadata({
    title: post.title + " | ProteinForIndia",
    description: post.excerpt,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 py-12 max-w-3xl min-h-screen">
      <div className="mb-10">
        <Link href="/blog" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to all articles
        </Link>
        <h1 className="text-4xl form-bold tracking-tight text-foreground sm:text-5xl font-extrabold mb-6 leading-tight">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-y py-4 border-border/50">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" /> {post.date}
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" /> {post.readTime}
          </div>
        </div>
      </div>

      <div className="w-full rounded-3xl overflow-hidden mb-12 shadow-lg border bg-muted">
        <img src={post.image} alt={post.title} className="w-full h-auto" />
      </div>

      <div className="prose prose-lg dark:prose-invert max-w-none 
          prose-headings:font-bold prose-headings:tracking-tight 
          prose-h1:text-3xl prose-h1:text-primary prose-h1:mt-8 prose-h1:mb-4
          prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
          prose-h3:text-xl prose-h3:mt-6
          prose-p:leading-relaxed prose-p:text-foreground/90
          prose-strong:text-foreground prose-strong:font-bold
          prose-ul:list-disc prose-ul:pl-6 prose-li:my-2
          prose-a:text-primary hover:prose-a:underline"
      >
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      <div className="mt-16 pt-8 border-t flex flex-col md:flex-row justify-between items-center bg-muted/30 p-8 rounded-3xl">
        <div>
          <h4 className="font-bold text-lg mb-2">Did this article help you?</h4>
          <p className="text-muted-foreground text-sm max-w-md">Share it with your friends and family on WhatsApp to spread awareness about the protein crisis.</p>
        </div>
        <a
          href={"https://api.whatsapp.com/send?text=Check out this article about India's protein crisis: " + encodeURIComponent('https://proteinforindia.com/blog/' + post.slug)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 md:mt-0 px-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold rounded-full shadow-lg shadow-[#25D366]/20 transition-all flex items-center gap-2"
        >
          Share on WhatsApp
        </a>
      </div>
    </article>
  );
}
