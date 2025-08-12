import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, User, Calendar } from "lucide-react";
import Link from "next/link";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/lib/blog";

export default function BlogPage() {
  const featuredPost = BLOG_POSTS[0];
  const otherPosts = BLOG_POSTS.slice(1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-red-600 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-white hover:bg-red-700 px-3 py-2 rounded">
            <ArrowLeft className="h-5 w-5" />
            <span className="text-2xl font-bold">ANDRA</span>
          </Link>
          <h1 className="text-white text-xl font-semibold">Blog Técnico</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Blog Técnico Andra
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conteúdo especializado sobre produtos elétricos, instalações, automação industrial e dicas técnicas para profissionais e entusiastas.
          </p>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Categorias</h2>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="text-sm py-2 px-4 cursor-pointer hover:bg-red-600 hover:text-white">
              Todos os Posts
            </Badge>
            {BLOG_CATEGORIES.map((category) => (
              <Badge
                key={category}
                variant="outline"
                className="text-sm py-2 px-4 cursor-pointer hover:bg-red-600 hover:text-white"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Post */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Post em Destaque</h2>
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gray-200">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {featuredPost.publishedAt.toLocaleDateString('pt-BR')}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {featuredPost.readTime} min
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {featuredPost.author}
                  </div>
                </div>
                <Badge className="bg-red-600 text-white mb-3 w-fit">
                  {featuredPost.category}
                </Badge>
                <CardTitle className="text-2xl mb-3 hover:text-red-600 transition-colors">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </CardTitle>
                <p className="text-gray-600 mb-4">
                  {featuredPost.excerpt}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {featuredPost.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      #{tag}
                    </Badge>
                  ))}
                </div>
                <Link href={`/blog/${featuredPost.slug}`}>
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    Ler Artigo Completo
                  </Button>
                </Link>
              </CardHeader>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Latest Posts */}
            <Card>
              <CardHeader>
                <CardTitle>Posts Recentes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {otherPosts.slice(0, 3).map((post) => (
                  <div key={post.id} className="border-b border-gray-100 pb-4 last:border-b-0">
                    <Link href={`/blog/${post.slug}`}>
                      <h3 className="font-semibold text-sm hover:text-red-600 transition-colors mb-2">
                        {post.title}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                      <Calendar className="h-3 w-3" />
                      {post.publishedAt.toLocaleDateString('pt-BR')}
                      <Clock className="h-3 w-3 ml-2" />
                      {post.readTime} min
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {post.category}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="bg-red-600 text-white">
              <CardHeader>
                <CardTitle>Receba Novos Artigos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">
                  Cadastre-se para receber nossos novos artigos técnicos por email.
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

            {/* Popular Tags */}
            <Card>
              <CardHeader>
                <CardTitle>Tags Populares</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {['schneider', 'siemens', 'disjuntor', 'automação', 'segurança', 'nbr5410', 'motores', 'inversores'].map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs cursor-pointer hover:bg-red-600 hover:text-white">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* All Posts Grid */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Todos os Artigos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-200">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.publishedAt.toLocaleDateString('pt-BR')}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime} min
                    </div>
                  </div>
                  <Badge className="bg-red-600 text-white mb-2 w-fit text-xs">
                    {post.category}
                  </Badge>
                  <CardTitle className="text-lg mb-2 hover:text-red-600 transition-colors">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </CardTitle>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="outline" size="sm" className="w-full">
                      Ler Mais
                    </Button>
                  </Link>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
