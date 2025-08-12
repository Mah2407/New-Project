import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, ShoppingCart, User, Phone, Scale, Clock } from "lucide-react";
import Link from "next/link";
import UserMenu from "@/components/UserMenu";
import CartButton from "@/components/CartButton";
import ProductCard from "@/components/ProductCard";
import ComparisonFloat from "@/components/ComparisonFloat";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { getLatestBlogPosts } from "@/lib/blog";

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden max-w-full">
      {/* Top Bar */}
      <div className="bg-gray-100 px-4 py-2 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="text-red-600">📍 Nossas Lojas</span>
          <div className="flex items-center gap-4">
            <span className="text-red-600">🛒 Loja Online</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-red-600 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-white text-2xl font-bold">ANDRA</div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl mx-8">
            <Link href="/busca" className="block">
              <div className="relative">
                <Input
                  type="search"
                  placeholder="Busque por produto, categoria ou marca"
                  className="w-full pl-4 pr-12 py-2 rounded cursor-pointer"
                  readOnly
                />
                <Button size="sm" className="absolute right-0 top-0 h-full bg-red-700 hover:bg-red-800">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </Link>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-4">
            <Link href="/blog">
              <Button variant="ghost" size="sm" className="text-white hover:bg-red-700 hidden md:flex">
                Blog
              </Button>
            </Link>
            <Link href="/comparacao">
              <Button variant="ghost" size="sm" className="text-white hover:bg-red-700">
                <Scale className="h-4 w-4" />
              </Button>
            </Link>
            <UserMenu />
            <CartButton />
          </div>
        </div>
      </header>

      {/* Hero Section - Schneider Banner */}
      <section className="px-4 py-8 w-full overflow-hidden">
        <div className="max-w-7xl mx-auto w-full">
          <div className="bg-green-600 rounded-lg relative text-white w-full max-w-full">
            {/* Mobile Layout */}
            <div className="block md:hidden w-full">
              <div className="p-4 pb-4 relative z-10 w-full">
                <div className="bg-green-700 inline-block px-3 py-1 rounded-lg mb-3">
                  <div className="text-center">
                    <div className="text-xs font-bold uppercase tracking-wide">AQUI TEM</div>
                    <div className="text-xs font-bold uppercase">VENDIDOS</div>
                  </div>
                </div>

                <h2 className="text-lg font-bold mb-3 leading-tight">
                  Produtos Schneider Electric<br />
                  Linhas Orion e Lunare Up
                </h2>

                <p className="text-sm mb-3 leading-relaxed">
                  Soluções elétricas com design moderno e tecnologia avançada.
                  Praticidade, versatilidade e segurança garantidas pela qualidade Schneider Electric.
                </p>

                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium">Linha Orion</span>
                  <div className="w-5 h-5 bg-white rounded flex items-center justify-center">
                    <img src="https://ext.same-assets.com/1630343518/3131840703.svg" alt="Schneider" className="h-3" />
                  </div>
                </div>

                <Button className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 text-sm">
                  Compre Agora
                </Button>
              </div>

              {/* Mobile Product Image */}
              <div className="flex justify-center pb-2">
                <img
                  src="https://ext.same-assets.com/1630343518/1689843399.png"
                  alt="Produtos Schneider"
                  className="h-24 object-contain"
                />
              </div>

              {/* Mobile Dots */}
              <div className="flex justify-center gap-1 pb-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-white' : 'bg-white/50'}`} />
                ))}
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden md:flex items-center justify-between p-6 w-full">
              <div className="z-10 flex-1 pr-6 max-w-2xl">
                <div className="bg-green-700 inline-block px-4 py-2 rounded-lg mb-4">
                  <div className="text-center">
                    <div className="text-sm font-bold uppercase tracking-wide">AQUI TEM</div>
                    <div className="text-sm font-bold uppercase">VENDIDOS</div>
                  </div>
                </div>

                <h2 className="text-2xl lg:text-3xl font-bold mb-4 leading-tight">
                  Produtos Schneider Electric<br />
                  Linhas Orion e Lunare Up
                </h2>

                <p className="text-base lg:text-lg mb-4 leading-relaxed">
                  Soluções elétricas com design moderno e tecnologia avançada.<br />
                  Praticidade, versatilidade e segurança garantidas<br />
                  pela qualidade Schneider Electric.
                </p>

                <div className="flex items-center gap-3 mb-4">
                  <span className="text-sm font-medium">Linha Orion</span>
                  <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                    <img src="https://ext.same-assets.com/1630343518/3131840703.svg" alt="Schneider" className="h-4" />
                  </div>
                </div>

                <Button className="bg-green-700 hover:bg-green-800 text-white px-6 py-2">
                  Compre Agora
                </Button>
              </div>

              {/* Desktop Product Image */}
              <div className="flex-shrink-0">
                <img
                  src="https://ext.same-assets.com/1630343518/1689843399.png"
                  alt="Produtos Schneider"
                  className="h-32 lg:h-40 object-contain"
                />
              </div>
            </div>

            {/* Desktop Dots */}
            <div className="hidden md:flex absolute bottom-3 left-6 gap-1">
              {[...Array(3)].map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-white' : 'bg-white/50'}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Benefits */}
      <section className="px-4 py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="flex items-center gap-3">
              <img src="https://ext.same-assets.com/1630343518/439027585.svg" alt="" className="w-12 h-12" />
              <div>
                <p className="font-semibold text-red-600">COMPRE NO SITE</p>
                <p className="text-sm text-gray-600">E RETIRE GRÁTIS</p>
                <p className="text-sm text-gray-600">NA LOJA</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <img src="https://ext.same-assets.com/1630343518/1534075311.svg" alt="" className="w-12 h-12" />
              <div>
                <p className="font-semibold text-red-600">*FRETE GRÁTIS</p>
                <p className="text-sm text-gray-600">ACIMA DE R$500,00</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <img src="https://ext.same-assets.com/1630343518/4115719226.svg" alt="" className="w-12 h-12" />
              <div>
                <p className="font-semibold text-red-600">PRODUTOS A PRONTA</p>
                <p className="text-sm text-gray-600">ENTREGA</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <img src="https://ext.same-assets.com/1630343518/3983617622.svg" alt="" className="w-12 h-12" />
              <div>
                <p className="font-semibold text-red-600">COMPRAS EM ATÉ</p>
                <p className="text-sm text-gray-600">6X SEM JUROS</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <img src="https://ext.same-assets.com/1630343518/510588826.svg" alt="" className="w-12 h-12" />
              <div>
                <p className="font-semibold text-red-600">AMBIENTE DE COMPRA</p>
                <p className="text-sm text-gray-600">100% SEGURO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Siemens Offers Section */}
      <section className="px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">OFERTAS SIEMENS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Product 1 */}
            <ProductCard
              id="siemens-143a"
              name="Chave Partida Softstarter 143A 200/480V 3Rw50556Ab14 Siemens"
              image="https://ext.same-assets.com/1630343518/3882390369.jpeg"
              originalPrice={8522.54}
              currentPrice={7670.29}
              discount={10}
              brand="Siemens"
            />

            {/* Product 2 */}
            <ProductCard
              id="siemens-45a"
              name="Chave Partida Softstarter 45A 200/480V 3Rw30361Bb14 Siemens"
              image="https://ext.same-assets.com/1630343518/560204452.png"
              originalPrice={3116.93}
              currentPrice={2805.24}
              discount={10}
              brand="Siemens"
            />

            {/* Product 3 */}
            <ProductCard
              id="siemens-inversor"
              name="Inversor de Frequência 0,75Cv 380/480V 1,7A G120C 6Sl3210-1Ke11-8Uf2 Siemens"
              image="https://ext.same-assets.com/1630343518/928996963.png"
              originalPrice={3320.72}
              currentPrice={2656.58}
              discount={20}
              brand="Siemens"
            />
          </div>
        </div>
      </section>

      {/* Rest of the page sections remain the same... */}
      {/* Cemar Banner */}
      <section className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-between">
            <div>
              <img src="https://ext.same-assets.com/1630343518/2846099330.png" alt="Cemar" className="h-16 mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">QUADROS DE DISTRIBUIÇÃO</h3>
              <p className="text-gray-600">Soluções elétricas para o seu negócio</p>
            </div>
            <div className="flex-1 text-right">
              <img src="https://ext.same-assets.com/1630343518/619906944.png" alt="Quadros" className="max-h-32 ml-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Cemar Products */}
      <section className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ProductCard
              id="cemar-1000x600x250"
              name="Quadro De Comando Ce-1000X600X250Mm Com Flange Cemar"
              image="https://ext.same-assets.com/1630343518/458230556.jpeg"
              currentPrice={1188.83}
              brand="Cemar"
            />

            <ProductCard
              id="cemar-1000x600x300"
              name="Quadro De Comando Ce-1000X600X300Mm Com Flange Cemar"
              image="https://ext.same-assets.com/1630343518/2184499116.jpeg"
              currentPrice={1209.82}
              brand="Cemar"
            />

            <ProductCard
              id="cemar-200x200x120"
              name="Quadro De Comando Ce-200X200X120Mm Sem Flange Cemar"
              image="https://ext.same-assets.com/1630343518/818335081.jpeg"
              currentPrice={267.25}
              brand="Cemar"
            />
          </div>
        </div>
      </section>

      {/* Category Banners */}
      <section className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Perfil de LED */}
            <div className="bg-gray-800 text-white rounded-lg p-8 relative overflow-hidden">
              <div className="z-10 relative">
                <h3 className="text-2xl font-bold mb-2">Perfil</h3>
                <h3 className="text-2xl font-bold mb-4">de LED</h3>
                <p className="text-sm mb-4">Transforme seus espaços com o perfil LED.</p>
                <p className="text-sm">Sistema prático e moderno para iluminação.</p>
              </div>
              <div className="absolute top-4 right-4">
                <img src="https://ext.same-assets.com/1630343518/1251471427.png" alt="Usina" className="h-8" />
              </div>
            </div>

            {/* Casa Inteligente */}
            <div className="bg-red-600 text-white rounded-lg p-8 relative overflow-hidden">
              <div className="z-10 relative">
                <h3 className="text-2xl font-bold mb-2">Casa</h3>
                <h3 className="text-2xl font-bold mb-4">Inteligente</h3>
                <p className="text-sm mb-4">Mais praticidade e segurança para sua residência.</p>
                <p className="text-sm">Mais tech, mais futuro, mais smart.</p>
              </div>
              <div className="absolute top-4 right-4">
                <img src="https://ext.same-assets.com/1630343518/2289446992.png" alt="Steck" className="h-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Logos Section */}
      <section className="px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">COMPRE POR MARCAS</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <img src="https://ext.same-assets.com/1630343518/3821447736.jpeg" alt="3M" className="w-full h-16 object-contain" />
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <img src="https://ext.same-assets.com/1630343518/4080961368.jpeg" alt="Alumbra" className="w-full h-16 object-contain" />
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <img src="https://ext.same-assets.com/1630343518/146051946.jpeg" alt="Ascael" className="w-full h-16 object-contain" />
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <img src="https://ext.same-assets.com/1630343518/2412803222.png" alt="Ayla" className="w-full h-16 object-contain" />
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <img src="https://ext.same-assets.com/1630343518/1725749607.jpeg" alt="Bella Luce" className="w-full h-16 object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="px-4 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">BLOG TÉCNICO</h2>
            <p className="text-gray-600">Conteúdo especializado para profissionais e entusiastas</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getLatestBlogPosts(3).map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-200">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge className="bg-red-600 text-white mb-2 text-xs">
                    {post.category}
                  </Badge>
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime} min
                    </div>
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="outline" size="sm" className="w-full">
                      Ler Artigo
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/blog">
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                Ver Todos os Artigos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-red-600 px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white">
              <h3 className="text-xl font-bold mb-2">CADASTRE-SE PARA</h3>
              <h3 className="text-xl font-bold">RECEBER NOSSAS NOVIDADES</h3>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Input
                type="email"
                placeholder="Seu email"
                className="flex-1 md:w-80"
              />
              <Button className="bg-red-700 hover:bg-red-800 text-white px-6">
                cadastrar
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Atendimento */}
            <div>
              <h4 className="font-bold text-gray-800 mb-4">Atendimento</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✉️ Fale Conosco</li>
                <li>📞 Central de Atendimento</li>
              </ul>
            </div>

            {/* Institucional */}
            <div>
              <h4 className="font-bold text-gray-800 mb-4">Institucional</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Quem Somos</li>
                <li>Nossas Lojas</li>
                <li>Serviços</li>
                <li>Responsabilidade Social</li>
                <li>Blog</li>
                <li>Contato</li>
                <li>Trabalhe Conosco</li>
              </ul>
            </div>

            {/* Minha Conta */}
            <div>
              <h4 className="font-bold text-gray-800 mb-4">Minha Conta</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Meus Dados</li>
                <li>2ª Via de Boleto</li>
                <li>Meus Pedidos</li>
                <li>Meus Favoritos</li>
              </ul>
            </div>

            {/* Suporte */}
            <div>
              <h4 className="font-bold text-gray-800 mb-4">Suporte</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Política de Entrega</li>
                <li>Trocas e Devoluções</li>
                <li>Formas de Pagamento</li>
                <li>Privacidade e Segurança</li>
              </ul>
            </div>
          </div>



          {/* Bottom Section */}
          <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
            <div>
              <p>Segurança e Tecnologia</p>
              <p>Formas de pagamento</p>
              <p>Powered By</p>
            </div>
            <div className="text-center md:text-right">
              <p className="mb-2">
                Todos os preços e condições deste site são válidos apenas para compras no site.
                Os preços previstos no site prevalecem aos demais anunciados em outros meios de comunicação e sites de buscas.
              </p>
              <p>
                Endereço: Av. Casa Verde, 3031 CEP:02519-200 São Paulo, SP, Brasil CNPJ: 47.674.429/0003-90
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Comparison Float */}
      <ComparisonFloat />

      {/* WhatsApp Float */}
      <WhatsAppFloat />
    </div>
  );
}

// Remove the inline ProductCard component and useCart import
