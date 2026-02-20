import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export default function BlogListingPage() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-6xl min-h-screen">
            <div className="text-center mb-16">
                <h1 className="text-4xl form-bold tracking-tight text-foreground sm:text-5xl mb-4 font-extrabold">
                    The Knowledge Hub
                </h1>
                <p className="text-lg text-muted-foreground w-full max-w-2xl mx-auto">
                    Deep dives into nutritional science, tailored specifically for Indian diets and lifestyles.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map((post) => (
                    <Link href={"/blog/" + post.slug} key={post.slug} className="group flex flex-col h-full bg-card border rounded-3xl overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 duration-300">

                        {/* Thumbnail */}
                        <div className="h-48 bg-muted border-b flex items-center justify-center relative overflow-hidden">
                            <img src={post.image} alt={post.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                        </div>

                        <div className="p-6 flex flex-col flex-1">
                            <div className="flex gap-4 text-xs font-semibold text-muted-foreground mb-4">
                                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                            </div>

                            <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors leading-tight">
                                {post.title}
                            </h2>

                            <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                                {post.excerpt}
                            </p>

                            <div className="flex items-center text-primary font-semibold text-sm mt-auto">
                                Read Article <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div >
    );
}
