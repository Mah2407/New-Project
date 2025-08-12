import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, User, Calendar, Share2, BookOpen } from "lucide-react";
import Link from "next/link";
import { getBlogPost, BLOG_POSTS } from "@/lib/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  // Get related posts from same category
  const relatedPosts = BLOG_POSTS
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-red-600 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/blog" className="flex items-center gap-3 text-white hover:bg-red-700 px-3 py-2 rounded">
            <ArrowLeft className="h-5 w-5" />
            <span className="text-2xl font-bold">ANDRA</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Share2 className="h-4 w-4 mr-2" />
              Compartilhar
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <article>
              {/* Article Header */}
              <div className="mb-8">
                <Link href="/blog" className="text-red-600 hover:text-red-700 text-sm font-medium mb-4 inline-flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Voltar ao Blog
                </Link>

                <Badge className="bg-red-600 text-white mb-4">
                  {post.category}
                </Badge>

                <h1 className="text-4xl font-bold text-gray-800 mb-4">
                  {post.title}
                </h1>

                <p className="text-xl text-gray-600 mb-6">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {post.publishedAt.toLocaleDateString('pt-BR')}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {post.readTime} min de leitura
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-sm">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Featured Image */}
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden mb-8">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Article Content */}
              <div className="prose prose-lg max-w-none">
                <div
                  className="text-gray-800 leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: post.content
                      .replace(/\n/g, '<br>')
                      .replace(/# (.*?)(<br>|$)/g, '<h1 class="text-3xl font-bold mt-8 mb-4 text-gray-800">$1</h1>')
                      .replace(/## (.*?)(<br>|$)/g, '<h2 class="text-2xl font-bold mt-6 mb-3 text-gray-800">$1</h2>')
                      .replace(/### (.*?)(<br>|$)/g, '<h3 class="text-xl font-semibold mt-4 mb-2 text-gray-800">$1</h3>')
                      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
                      .replace(/- \*\*(.*?)\*\*:/g, '<li class="mb-2"><strong class="font-semibold">$1</strong>:')
                      .replace(/- (.*?)(<br>|$)/g, '<li class="mb-1 ml-4">• $1</li>')
                      .replace(/```([\s\S]*?)```/g, '<pre class="bg-gray-100 p-4 rounded-lg mt-4 mb-4 overflow-x-auto"><code>$1</code></pre>')
                      .replace(/\| (.*?) \|/g, '<tr><td class="border px-4 py-2">$1</td></tr>')
                  }}
                />
              </div>

              {/* Article Footer */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Gostou do artigo?</p>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-red-600 hover:bg-red-700">
                        Compartilhar
                      </Button>
                      <Button size="sm" variant="outline">
                        Salvar
                      </Button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Categoria</p>
                    <Badge className="bg-red-600 text-white">
                      {post.category}
                    </Badge>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Table of Contents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Neste Artigo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  {post.content
                    .split('\n')
                    .filter(line => line.startsWith('## '))
                    .map((heading, index) => (
                      <div key={index} className="text-gray-600 hover:text-red-600 cursor-pointer">
                        {heading.replace('## ', '')}
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Artigos Relacionados</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relatedPosts.map((relatedPost) => (
                    <div key={relatedPost.id} className="border-b border-gray-100 pb-4 last:border-b-0">
                      <Link href={`/blog/${relatedPost.slug}`}>
                        <h3 className="font-semibold text-sm hover:text-red-600 transition-colors mb-2">
                          {relatedPost.title}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                        <Clock className="h-3 w-3" />
                        {relatedPost.readTime} min
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Newsletter Signup */}
            <Card className="bg-red-600 text-white">
              <CardHeader>
                <CardTitle>Receba Mais Conteúdo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">
                  Cadastre-se para receber novos artigos técnicos diretamente no seu email.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Seu email"
                    className="w-full px-3 py-2 rounded text-gray-800"
                  />
                  <Button className="w-full bg-red-700 hover:bg-red-800">
                    Cadastrar
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Author Info */}
            <Card>
              <CardHeader>
                <CardTitle>Sobre o Autor</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{post.author}</p>
                    <p className="text-sm text-gray-600">Especialista Técnico</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Profissional especializado em produtos elétricos e automação industrial,
                  com vasta experiência em projetos e consultoria técnica.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-between items-center">
          <Link href="/blog">
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar ao Blog
            </Button>
          </Link>

          <div className="flex gap-4">
            <Button className="bg-red-600 hover:bg-red-700">
              Explorar Produtos
            </Button>
            <Button variant="outline">
              Falar com Especialista
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Generate static params for static export
export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}
