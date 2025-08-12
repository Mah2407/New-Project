"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Package, CreditCard, QrCode, Home, FileText, Share2 } from "lucide-react";

function PaymentSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [orderData, setOrderData] = useState({
    orderId: "",
    paymentMethod: "",
    estimatedDelivery: ""
  });

  useEffect(() => {
    const orderId = searchParams.get("order");
    const method = searchParams.get("method");

    if (!orderId || !method) {
      router.push("/");
      return;
    }

    // Calculate estimated delivery date (7 business days)
    const today = new Date();
    const deliveryDate = new Date(today);
    deliveryDate.setDate(today.getDate() + 7);

    setOrderData({
      orderId,
      paymentMethod: method,
      estimatedDelivery: deliveryDate.toLocaleDateString('pt-BR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    });
  }, [searchParams, router]);

  const getPaymentMethodInfo = (method: string) => {
    switch (method) {
      case "pix":
        return {
          icon: QrCode,
          name: "PIX",
          description: "Pagamento aprovado instantaneamente"
        };
      case "card":
        return {
          icon: CreditCard,
          name: "Cartão de Crédito",
          description: "Pagamento processado com sucesso"
        };
      default:
        return {
          icon: CreditCard,
          name: "Cartão",
          description: "Pagamento aprovado"
        };
    }
  };

  const paymentInfo = getPaymentMethodInfo(orderData.paymentMethod);
  const PaymentIcon = paymentInfo.icon;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-red-600 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          <div className="text-white text-2xl font-bold">ANDRA</div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="bg-green-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Pedido Confirmado!
          </h1>
          <p className="text-lg text-gray-600">
            Obrigado pela sua compra. Seu pedido foi processado com sucesso.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-red-600" />
                Detalhes do Pedido
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-700">Número do Pedido:</span>
                  <span className="font-mono text-sm bg-white px-2 py-1 rounded">
                    {orderData.orderId || "ANDRA-" + Date.now()}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-700">Data do Pedido:</span>
                  <span className="text-sm">
                    {new Date().toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-700">Status:</span>
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    Confirmado
                  </Badge>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center gap-3 mb-3">
                  <PaymentIcon className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-semibold">{paymentInfo.name}</p>
                    <p className="text-sm text-gray-600">{paymentInfo.description}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-red-600" />
                Informações de Entrega
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold text-blue-800">Entrega Prevista</span>
                </div>
                <p className="text-blue-700 font-medium">
                  {orderData.estimatedDelivery || "Em breve"}
                </p>
                <p className="text-sm text-blue-600 mt-1">
                  Você receberá o código de rastreamento por e-mail em breve
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">Próximos passos:</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Pagamento confirmado</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span>Preparando pedido (1-2 dias úteis)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                    <span>Enviado para transportadora</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                    <span>Produto entregue</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Important Information */}
        <Card className="mt-8">
          <CardContent className="pt-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
              <h3 className="font-semibold text-yellow-800 mb-2">Informações Importantes:</h3>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Você receberá um e-mail de confirmação em alguns minutos</li>
                <li>• O código de rastreamento será enviado quando o produto for despachado</li>
                <li>• Em caso de dúvidas, entre em contato através de nosso suporte online</li>
                <li>• Mantenha o número do pedido para consultas futuras</li>
              </ul>
            </div>

            <div className="text-center">
              <p className="text-gray-600 mb-4">
                Obrigado por escolher a Andra! Esperamos que você tenha uma ótima experiência com nossos produtos.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
          <Link href="/conta/pedidos">
            <Button variant="outline" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Acompanhar Pedidos
            </Button>
          </Link>
          <Link href="/">
            <Button className="bg-red-600 hover:bg-red-700 flex items-center gap-2">
              <Home className="h-4 w-4" />
              Continuar Comprando
            </Button>
          </Link>
          <Button variant="outline" className="flex items-center gap-2">
            <Share2 className="h-4 w-4" />
            Compartilhar
          </Button>
        </div>

        {/* Contact Support */}
        <div className="text-center mt-8 pt-8 border-t border-gray-200">
          <p className="text-gray-600 mb-2">Precisa de ajuda?</p>
          <div className="flex justify-center gap-4">

            <a
              href="mailto:suporte@andra.com.br"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              suporte@andra.com.br
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando...</p>
        </div>
      </div>
    }>
      <PaymentSuccessContent />
    </Suspense>
  );
}
