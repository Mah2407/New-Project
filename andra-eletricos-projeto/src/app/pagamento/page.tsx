"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, QrCode, Shield, Check, Copy, Clock, MessageCircle } from "lucide-react";

export default function PaymentPage() {
  const { user, isAuthenticated, loading } = useAuth();
  const { items, finalTotal, clearCart } = useCart();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [pixCode, setPixCode] = useState("");
  const [pixExpiry, setPixExpiry] = useState<Date | null>(null);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, loading, router]);

  useEffect(() => {
    if (items.length === 0) {
      router.push("/");
    }
  }, [items.length, router]);

  const generatePixCode = () => {
    // Generate a mock PIX code
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 9);
    const finalAmount = finalTotal * 0.95; // Apply 5% PIX discount
    const code = `00020126580014BR.GOV.BCB.PIX01369d5e7a3e-8a1f-4f57-9c8b-${timestamp}52040000530398654${finalAmount.toFixed(2).replace('.', '')}5802BR5913ANDRA ELETRICA6009SAO PAULO62070503***6304${random.toUpperCase()}`;
    setPixCode(code);

    // Set expiry time (30 minutes from now)
    const expiry = new Date();
    expiry.setMinutes(expiry.getMinutes() + 30);
    setPixExpiry(expiry);
  };

  const processPayment = async () => {
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Generate order ID
    const orderId = `ANDRA-${Date.now()}`;

    // Clear cart and redirect to success
    clearCart();
    router.push(`/pagamento/sucesso?order=${orderId}&method=pix`);
  };

  const copyPixCode = () => {
    navigator.clipboard.writeText(pixCode);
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
          <Link href="/checkout" className="flex items-center gap-3 text-white hover:bg-red-700 px-3 py-2 rounded">
            <ArrowLeft className="h-5 w-5" />
            <span className="text-2xl font-bold">ANDRA</span>
          </Link>
          <h1 className="text-white text-xl font-semibold">Pagamento</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Method */}
          <div className="lg:col-span-2 space-y-6">


            {/* PIX Payment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5 text-red-600" />
                  Pagamento via PIX
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <QrCode className="h-5 w-5 text-blue-600" />
                      <h3 className="font-semibold text-blue-800">PIX com 5% de Desconto</h3>
                    </div>
                    <p className="text-sm text-blue-700 mb-3">
                      Gere o código PIX e efetue o pagamento pelo app do seu banco.
                    </p>
                    <ul className="text-xs text-blue-600 space-y-1">
                      <li>• Desconto de 5% aplicado automaticamente</li>
                      <li>• Aprovação instantânea</li>
                      <li>• Código válido por 30 minutos</li>
                    </ul>
                  </div>

                  {!pixCode ? (
                    <div className="text-center py-6">
                      <Button
                        onClick={generatePixCode}
                        className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-8"
                      >
                        <QrCode className="h-5 w-5 mr-2" />
                        Gerar Código PIX
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-3">
                          <Clock className="h-5 w-5 text-blue-600" />
                          <span className="font-semibold text-blue-800">
                            Código PIX gerado - Válido até {pixExpiry?.toLocaleTimeString('pt-BR')}
                          </span>
                        </div>
                        <div className="bg-white border rounded p-3 mb-3">
                          <p className="text-xs font-mono break-all text-gray-700 mb-2">
                            {pixCode}
                          </p>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={copyPixCode}
                            className="flex items-center gap-1"
                          >
                            <Copy className="h-3 w-3" />
                            Copiar código
                          </Button>
                        </div>
                        <div className="text-sm text-blue-700">
                          <p className="mb-1">✓ Desconto de 5% já aplicado</p>
                          <p className="mb-1">✓ Use o código no app do seu banco</p>
                          <p>✓ Pagamento aprovado instantaneamente</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex items-center gap-3 text-green-700 mb-4">
                      <Shield className="h-5 w-5" />
                      <span className="text-sm font-medium">
                        Transação protegida com criptografia SSL de 256 bits
                      </span>
                    </div>

                    <Button
                      onClick={processPayment}
                      disabled={isProcessing || !pixCode}
                      className="w-full bg-red-600 hover:bg-red-700 text-white py-3 text-lg"
                    >
                      {isProcessing ? (
                        <div className="flex items-center gap-2">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          Processando pagamento...
                        </div>
                      ) : (
                        "Confirmar Pagamento PIX"
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Resumo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>R$ {finalTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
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

                <div className="text-xs text-gray-500 pt-4 border-t border-gray-200 space-y-2">
                  <p>• Todos os produtos têm garantia</p>
                  <p>• Entrega em todo o Brasil</p>
                  <p>• Suporte técnico especializado</p>
                  <p>• Atendimento online especializado</p>
                </div>

                {/* Alternative Contact */}
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm font-medium text-gray-700 mb-2">Precisa de ajuda?</p>
                  <Button variant="outline" size="sm" className="w-full text-blue-600 border-blue-600 hover:bg-blue-50">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Suporte Online
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
