"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, QrCode, MapPin, Truck, Shield, MessageCircle, Phone, User } from "lucide-react";

export default function CheckoutPage() {
  const { user, isAuthenticated, loading } = useAuth();
  const { items, totalValue, shippingCost, finalTotal, shippingAddress, calculateShipping } = useCart();
  const router = useRouter();
  const [zipCode, setZipCode] = useState("");
  const [isCalculatingShipping, setIsCalculatingShipping] = useState(false);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login?redirect=/checkout");
    }
  }, [isAuthenticated, loading, router]);

  useEffect(() => {
    if (items.length === 0) {
      router.push("/");
    }
  }, [items.length, router]);

  const handleCalculateShipping = async () => {
    if (zipCode.length === 8) {
      setIsCalculatingShipping(true);
      await calculateShipping(zipCode);
      setIsCalculatingShipping(false);
    }
  };

  const formatZipCode = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length <= 8) {
      return numbers.replace(/(\d{5})(\d{3})/, "$1-$2");
    }
    return value;
  };

  const handleZipCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatZipCode(e.target.value);
    setZipCode(formatted);
  };



  if (loading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-red-600 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/carrinho" className="flex items-center gap-3 text-white hover:bg-red-700 px-3 py-2 rounded">
            <ArrowLeft className="h-5 w-5" />
            <span className="text-2xl font-bold">ANDRA</span>
          </Link>
          <h1 className="text-white text-xl font-semibold">Finalizar Compra</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">


            {/* Delivery Address */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-red-600" />
                  Endereço de Entrega
                </CardTitle>
              </CardHeader>
              <CardContent>
                {shippingAddress ? (
                  <div className="bg-gray-50 p-4 rounded">
                    <p className="font-semibold">{shippingAddress.recipientName}</p>
                    <p>{shippingAddress.street}, {shippingAddress.number}</p>
                    {shippingAddress.complement && <p>{shippingAddress.complement}</p>}
                    <p>{shippingAddress.neighborhood}</p>
                    <p>{shippingAddress.city} - {shippingAddress.state}</p>
                    <p>CEP: {shippingAddress.zipCode}</p>
                    <p>Tel: {shippingAddress.recipientPhone}</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-gray-600">Calculate o frete informando seu CEP:</p>
                    <div className="flex gap-2">
                      <Input
                        type="text"
                        placeholder="00000-000"
                        value={zipCode}
                        onChange={handleZipCodeChange}
                        maxLength={9}
                        className="flex-1"
                      />
                      <Button
                        onClick={handleCalculateShipping}
                        disabled={zipCode.length !== 9 || isCalculatingShipping}
                        className="bg-red-600 hover:bg-red-700"
                      >
                        {isCalculatingShipping ? "Calculando..." : "Calcular"}
                      </Button>
                    </div>
                    <Link href="/conta/enderecos">
                      <Button variant="outline" className="w-full">
                        Gerenciar Endereços
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Shipping Options */}
            {shippingCost >= 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="h-5 w-5 text-red-600" />
                    Entrega
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border rounded p-4 bg-green-50 border-green-200">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-green-800">Entrega Padrão</p>
                        <p className="text-sm text-green-600">5-7 dias úteis</p>
                      </div>
                      <div className="text-right">
                        {shippingCost === 0 ? (
                          <p className="font-bold text-green-600">GRÁTIS</p>
                        ) : (
                          <p className="font-bold text-green-600">
                            R$ {shippingCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* PIX Payment Option */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5 text-red-600" />
                  Forma de Pagamento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <QrCode className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold text-blue-800">Pagamento via PIX</h3>
                  </div>
                  <p className="text-sm text-blue-700 mb-3">
                    Após confirmar o pedido, você receberá o código PIX para pagamento instantâneo.
                  </p>
                  <ul className="text-xs text-blue-600 space-y-1">
                    <li>• Desconto de 5% no PIX</li>
                    <li>• Aprovação imediata</li>
                    <li>• Seguro e prático</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Security */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 text-green-700">
                  <Shield className="h-5 w-5" />
                  <span className="text-sm font-medium">
                    Seus dados estão protegidos com criptografia SSL
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Items */}
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-b-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 line-clamp-2">
                          {item.name}
                        </h4>
                        <p className="text-xs text-gray-500">{item.brand}</p>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-xs text-gray-600">Qtd: {item.quantity}</span>
                          <span className="text-sm font-semibold text-red-600">
                            R$ {(item.price * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-2 pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span>R$ {totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Frete:</span>
                    <span>
                      {shippingCost === 0 ? "GRÁTIS" : `R$ ${shippingCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Desconto PIX (5%):</span>
                    <span>-R$ {(finalTotal * 0.05).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-red-600 pt-2 border-t border-gray-200">
                    <span>Total:</span>
                    <span>
                      R$ {(finalTotal * 0.95).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                {/* Continue Button */}
                <Link href="/pagamento">
                  <Button
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-3"
                    disabled={shippingCost < 0}
                  >
                    <QrCode className="h-4 w-4 mr-2" />
                    Gerar PIX para Pagamento
                  </Button>
                </Link>



                <p className="text-xs text-gray-500 text-center">
                  Ao confirmar, você concorda com nossos termos e condições
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
