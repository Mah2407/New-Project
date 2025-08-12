"use client";

import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plus, Minus, Trash2, ShoppingCart, Heart, Truck, Shield, MessageCircle, QrCode } from "lucide-react";

export default function CartPage() {
  const { items, totalItems, totalValue, updateQuantity, removeItem, clearCart } = useCart();
  const { isAuthenticated } = useAuth();

  const getSavingsAmount = () => {
    return items.reduce((total, item) => {
      if (item.originalPrice) {
        return total + ((item.originalPrice - item.price) * item.quantity);
      }
      return total;
    }, 0);
  };



  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-red-600 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-white hover:bg-red-700 px-3 py-2 rounded">
            <ArrowLeft className="h-5 w-5" />
            <span className="text-2xl font-bold">ANDRA</span>
          </Link>
          <h1 className="text-white text-xl font-semibold">Carrinho de Compras</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {items.length === 0 ? (
          /* Empty Cart */
          <Card className="text-center py-12">
            <CardContent>
              <ShoppingCart className="h-24 w-24 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Seu carrinho está vazio
              </h2>
              <p className="text-gray-600 mb-6">
                Adicione produtos ao seu carrinho para continuar comprando
              </p>
              <Link href="/">
                <Button className="bg-red-600 hover:bg-red-700">
                  Continuar Comprando
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-800">
                  Itens no Carrinho ({totalItems})
                </h2>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearCart}
                  className="text-red-600 border-red-600 hover:bg-red-50"
                >
                  Limpar Carrinho
                </Button>
              </div>



              {/* Savings Banner */}
              {getSavingsAmount() > 0 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-medium">
                    🎉 Você está economizando R$ {getSavingsAmount().toLocaleString('pt-BR', { minimumFractionDigits: 2 })} nesta compra!
                  </p>
                </div>
              )}

              <div className="space-y-4">
                {items.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-24 h-24 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold text-gray-900 line-clamp-2">
                              {item.name}
                            </h3>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeItem(item.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>

                          <p className="text-sm text-gray-600 mb-2">{item.brand}</p>

                          {item.discount && (
                            <Badge className="bg-blue-100 text-blue-800 border-blue-200 mb-2">
                              {item.discount}% OFF
                            </Badge>
                          )}

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-sm text-gray-600">Quantidade:</span>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                  className="h-8 w-8 p-0"
                                >
                                  <Minus className="h-3 w-3" />
                                </Button>
                                <Input
                                  type="number"
                                  value={item.quantity}
                                  onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                                  className="w-16 h-8 text-center"
                                  min="1"
                                />
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="h-8 w-8 p-0"
                                >
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>

                            <div className="text-right">
                              {item.originalPrice && (
                                <p className="text-sm text-gray-400 line-through">
                                  R$ {(item.originalPrice * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                </p>
                              )}
                              <p className="text-lg font-bold text-red-600">
                                R$ {(item.price * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                              </p>
                              <p className="text-xs text-gray-500">
                                Unitário: R$ {item.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-2 mt-3">
                            <Button variant="outline" size="sm" className="flex items-center gap-1">
                              <Heart className="h-3 w-3" />
                              Favoritar
                            </Button>
                            <Button variant="outline" size="sm">
                              Compartilhar
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Continue Shopping */}
              <div className="text-center pt-6">
                <Link href="/">
                  <Button variant="outline" className="flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Continuar Comprando
                  </Button>
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Resumo do Pedido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'itens'}):</span>
                      <span>R$ {totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    </div>
                    {getSavingsAmount() > 0 && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Economia:</span>
                        <span>-R$ {getSavingsAmount().toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span>Frete:</span>
                      <span className="text-green-600">
                        {totalValue >= 500 ? "GRÁTIS" : "Calcular no checkout"}
                      </span>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between text-lg font-bold text-red-600">
                      <span>Total:</span>
                      <span>R$ {totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    </div>
                    {totalValue < 500 && (
                      <p className="text-xs text-gray-500 mt-1">
                        Adicione R$ {(500 - totalValue).toLocaleString('pt-BR', { minimumFractionDigits: 2 })} para ganhar frete grátis
                      </p>
                    )}
                  </div>



                  {/* PIX Checkout Button */}
                  {isAuthenticated ? (
                    <Link href="/checkout">
                      <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 text-lg">
                        <QrCode className="h-5 w-5 mr-2" />
                        Finalizar com PIX
                      </Button>
                    </Link>
                  ) : (
                    <Link href="/login?redirect=/checkout">
                      <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 text-lg">
                        Fazer Login para Continuar
                      </Button>
                    </Link>
                  )}

                  {/* Payment Options */}
                  <div className="text-center text-sm text-gray-600">
                    <p className="mb-2">Formas de pagamento:</p>
                    <div className="flex justify-center gap-2 text-xs">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">PIX com 5% OFF</span>
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded">Cartão 6x sem juros</span>
                    </div>
                  </div>

                  {/* Trust Badges */}
                  <div className="space-y-3 pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Truck className="h-4 w-4 text-green-600" />
                      <span>Frete grátis acima de R$ 500</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Shield className="h-4 w-4 text-green-600" />
                      <span>Compra 100% segura</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MessageCircle className="h-4 w-4 text-green-600" />
                      <span>Atendimento especializado</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
