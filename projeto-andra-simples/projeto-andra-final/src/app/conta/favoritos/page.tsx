"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Heart, ShoppingCart, Trash2, Share2 } from "lucide-react";

// Mock favorites data
const mockFavorites = [
  {
    id: "1",
    name: "Chave Partida Softstarter 143A 200/480V 3Rw50556Ab14 Siemens",
    image: "https://ext.same-assets.com/1630343518/3882390369.jpeg",
    originalPrice: 8522.54,
    currentPrice: 7670.29,
    discount: 10,
    brand: "Siemens",
    inStock: true,
    dateAdded: "2024-01-15"
  },
  {
    id: "2",
    name: "Inversor de Frequência 0,75Cv 380/480V 1,7A G120C 6Sl3210-1Ke11-8Uf2 Siemens",
    image: "https://ext.same-assets.com/1630343518/928996963.png",
    originalPrice: 3320.72,
    currentPrice: 2656.58,
    discount: 20,
    brand: "Siemens",
    inStock: true,
    dateAdded: "2024-01-10"
  },
  {
    id: "3",
    name: "Luminária Led High Bay 150W 220/240V 6500K 19500Lm IP65 911401827982 Philips",
    image: "https://ext.same-assets.com/1630343518/361743742.jpeg",
    originalPrice: 524.09,
    currentPrice: 524.09,
    discount: 0,
    brand: "Philips",
    inStock: false,
    dateAdded: "2024-01-05"
  }
];

export default function FavoritesPage() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const [favorites, setFavorites] = useState(mockFavorites);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, loading, router]);

  const removeFavorite = (id: string) => {
    setFavorites(prev => prev.filter(item => item.id !== id));
  };

  const addToCart = (id: string) => {
    // Mock add to cart functionality
    console.log("Added to cart:", id);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-red-600 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/conta" className="flex items-center gap-3 text-white hover:bg-red-700 px-3 py-2 rounded">
            <ArrowLeft className="h-5 w-5" />
            <span className="text-2xl font-bold">ANDRA</span>
          </Link>
          <h1 className="text-white text-xl font-semibold">Meus Favoritos</h1>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Heart className="h-6 w-6 text-red-600" />
              Lista de Desejos
            </h2>
            <p className="text-gray-600 mt-1">
              {favorites.length} {favorites.length === 1 ? 'produto salvo' : 'produtos salvos'}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-1" />
              Compartilhar Lista
            </Button>
          </div>
        </div>

        {/* Favorites Grid */}
        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((product) => (
              <Card key={product.id} className="relative group hover:shadow-lg transition-shadow">
                <div className="absolute top-4 right-4 z-10 flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="bg-white/80 hover:bg-white"
                    onClick={() => removeFavorite(product.id)}
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="bg-white/80 hover:bg-white"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>

                <CardContent className="p-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover mb-4 rounded"
                  />

                  {product.discount > 0 && (
                    <Badge className="bg-blue-600 text-white mb-2">
                      {product.brand} | {product.discount}% OFF
                    </Badge>
                  )}

                  <h3 className="font-semibold text-sm mb-3 line-clamp-2">
                    {product.name}
                  </h3>

                  <div className="mb-4">
                    {product.discount > 0 && (
                      <span className="text-gray-400 line-through text-sm">
                        R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </span>
                    )}
                    <span className="text-red-600 font-bold text-lg ml-2">
                      R$ {product.currentPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  {/* Stock Status */}
                  <div className="mb-4">
                    {product.inStock ? (
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        Em estoque
                      </Badge>
                    ) : (
                      <Badge className="bg-red-100 text-red-800 border-red-200">
                        Fora de estoque
                      </Badge>
                    )}
                  </div>

                  <Button
                    className={`w-full ${product.inStock
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-gray-400 cursor-not-allowed'
                    }`}
                    disabled={!product.inStock}
                    onClick={() => addToCart(product.id)}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    {product.inStock ? 'Adicionar ao carrinho' : 'Indisponível'}
                  </Button>

                  <p className="text-xs text-gray-500 mt-2 text-center">
                    Adicionado em {new Date(product.dateAdded).toLocaleDateString('pt-BR')}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          /* Empty State */
          <Card className="text-center py-12">
            <CardContent>
              <Heart className="h-24 w-24 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Sua lista de desejos está vazia
              </h3>
              <p className="text-gray-600 mb-6">
                Navegue pelos produtos e adicione seus favoritos clicando no ♡
              </p>
              <Link href="/">
                <Button className="bg-red-600 hover:bg-red-700">
                  Explorar Produtos
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {/* Recommendations */}
        {favorites.length > 0 && (
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">
              Produtos relacionados aos seus favoritos
            </h3>
            <div className="bg-gray-100 rounded-lg p-8 text-center">
              <p className="text-gray-600 mb-4">
                Baseado nos produtos que você salvou, selecionamos estas opções para você
              </p>
              <Link href="/">
                <Button variant="outline">
                  Ver Recomendações
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
