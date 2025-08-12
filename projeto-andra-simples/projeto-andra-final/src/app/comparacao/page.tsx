'use client';

import { useComparison } from "@/contexts/ComparisonContext";
import { useCart } from "@/contexts/CartContext";
import { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, X, ShoppingCart, Scale } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ComparisonPage() {
  const { comparisonProducts, removeFromComparison, clearComparison } = useComparison();
  const { addItem } = useCart();
  const router = useRouter();

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      image: product.images[0],
      price: product.currentPrice,
      originalPrice: product.originalPrice,
      brand: product.brand,
      discount: product.discount
    });
  };

  if (comparisonProducts.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-red-600 px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 text-white hover:bg-red-700 px-3 py-2 rounded">
              <ArrowLeft className="h-5 w-5" />
              <span className="text-2xl font-bold">ANDRA</span>
            </Link>
            <h1 className="text-white text-xl font-semibold">Comparação de Produtos</h1>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <Scale className="h-16 w-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Nenhum produto selecionado para comparação
          </h2>
          <p className="text-gray-600 mb-8">
            Adicione produtos à comparação para visualizar suas especificações lado a lado.
          </p>
          <Link href="/">
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              Explorar Produtos
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-red-600 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-white hover:bg-red-700 px-3 py-2 rounded">
            <ArrowLeft className="h-5 w-5" />
            <span className="text-2xl font-bold">ANDRA</span>
          </Link>
          <div className="flex items-center gap-4">
            <h1 className="text-white text-xl font-semibold">
              Comparação de Produtos ({comparisonProducts.length})
            </h1>
            <Button
              variant="outline"
              onClick={clearComparison}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Limpar Tudo
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Desktop Table View */}
        <div className="hidden lg:block">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <td className="p-4 font-semibold text-gray-600 w-48">Especificação</td>
                      {comparisonProducts.map((product) => (
                        <td key={product.id} className="p-4 text-center relative">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromComparison(product.id)}
                            className="absolute top-2 right-2 h-6 w-6 p-0 text-gray-400 hover:text-red-600"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                          <div className="pt-6">
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-24 h-24 object-cover mx-auto mb-3 rounded"
                            />
                            {product.discount && (
                              <Badge className="bg-blue-600 text-white mb-2">
                                {product.brand} | {product.discount}% OFF
                              </Badge>
                            )}
                            <h3 className="font-semibold text-sm mb-2 line-clamp-2">
                              {product.name}
                            </h3>
                            <div className="mb-3">
                              {product.originalPrice && (
                                <div className="text-gray-400 line-through text-xs">
                                  R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                </div>
                              )}
                              <div className="text-red-600 font-bold text-lg">
                                R$ {product.currentPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                              </div>
                            </div>
                            <Button
                              onClick={() => handleAddToCart(product)}
                              size="sm"
                              className="bg-red-600 hover:bg-red-700 text-white mb-2"
                            >
                              <ShoppingCart className="h-3 w-3 mr-1" />
                              Adicionar
                            </Button>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-4 font-medium bg-gray-50">Marca</td>
                      {comparisonProducts.map((product) => (
                        <td key={product.id} className="p-4 text-center">{product.brand}</td>
                      ))}
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium bg-gray-50">Categoria</td>
                      {comparisonProducts.map((product) => (
                        <td key={product.id} className="p-4 text-center">{product.category || "N/A"}</td>
                      ))}
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium bg-gray-50">Tensão</td>
                      {comparisonProducts.map((product) => (
                        <td key={product.id} className="p-4 text-center">
                          {product.specifications.find(spec => spec.label.toLowerCase().includes('tensão'))?.value || "N/A"}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium bg-gray-50">Corrente</td>
                      {comparisonProducts.map((product) => (
                        <td key={product.id} className="p-4 text-center">
                          {product.specifications.find(spec => spec.label.toLowerCase().includes('corrente'))?.value || "N/A"}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium bg-gray-50">Potência</td>
                      {comparisonProducts.map((product) => (
                        <td key={product.id} className="p-4 text-center">
                          {product.specifications.find(spec => spec.label.toLowerCase().includes('potência'))?.value || "N/A"}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium bg-gray-50">Dimensões</td>
                      {comparisonProducts.map((product) => (
                        <td key={product.id} className="p-4 text-center">{product.dimensions || "N/A"}</td>
                      ))}
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium bg-gray-50">Peso</td>
                      {comparisonProducts.map((product) => (
                        <td key={product.id} className="p-4 text-center">{product.weight || "N/A"}</td>
                      ))}
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium bg-gray-50">Garantia</td>
                      {comparisonProducts.map((product) => (
                        <td key={product.id} className="p-4 text-center">{product.warranty || "N/A"}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-medium bg-gray-50">Em Estoque</td>
                      {comparisonProducts.map((product) => (
                        <td key={product.id} className="p-4 text-center">
                          <Badge variant={product.inStock ? "default" : "destructive"}>
                            {product.inStock ? "Disponível" : "Indisponível"}
                          </Badge>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mobile Card View */}
        <div className="lg:hidden space-y-6">
          {comparisonProducts.map((product) => (
            <Card key={product.id}>
              <CardHeader className="relative pb-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFromComparison(product.id)}
                  className="absolute top-4 right-4 h-6 w-6 p-0 text-gray-400 hover:text-red-600"
                >
                  <X className="h-3 w-3" />
                </Button>
                <div className="text-center pr-8">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-32 h-32 object-cover mx-auto mb-3 rounded"
                  />
                  {product.discount && (
                    <Badge className="bg-blue-600 text-white mb-2">
                      {product.brand} | {product.discount}% OFF
                    </Badge>
                  )}
                  <CardTitle className="text-base mb-2">{product.name}</CardTitle>
                  <div className="mb-3">
                    {product.originalPrice && (
                      <div className="text-gray-400 line-through text-sm">
                        R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </div>
                    )}
                    <div className="text-red-600 font-bold text-xl">
                      R$ {product.currentPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                  <Button
                    onClick={() => handleAddToCart(product)}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Adicionar ao Carrinho
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="font-medium">Marca:</span>
                    <div className="text-gray-600">{product.brand}</div>
                  </div>
                  <div>
                    <span className="font-medium">Categoria:</span>
                    <div className="text-gray-600">{product.category || "N/A"}</div>
                  </div>
                  <div>
                    <span className="font-medium">Tensão:</span>
                    <div className="text-gray-600">
                      {product.specifications.find(spec => spec.label.toLowerCase().includes('tensão'))?.value || "N/A"}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Corrente:</span>
                    <div className="text-gray-600">
                      {product.specifications.find(spec => spec.label.toLowerCase().includes('corrente'))?.value || "N/A"}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Potência:</span>
                    <div className="text-gray-600">
                      {product.specifications.find(spec => spec.label.toLowerCase().includes('potência'))?.value || "N/A"}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Garantia:</span>
                    <div className="text-gray-600">{product.warranty || "N/A"}</div>
                  </div>
                  <div className="col-span-2">
                    <span className="font-medium">Dimensões:</span>
                    <div className="text-gray-600">{product.dimensions || "N/A"}</div>
                  </div>
                  <div>
                    <span className="font-medium">Estoque:</span>
                    <div>
                      <Badge variant={product.inStock ? "default" : "destructive"}>
                        {product.inStock ? "Disponível" : "Indisponível"}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="mt-8 text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button variant="outline">
                Continuar Comprando
              </Button>
            </Link>
            <Button
              onClick={() => {
                comparisonProducts.forEach(product => handleAddToCart(product));
                router.push('/carrinho');
              }}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Adicionar Todos ao Carrinho
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
