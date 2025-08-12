"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Package, Eye, Truck, CheckCircle, Clock } from "lucide-react";

// Mock order data
const mockOrders = [
  {
    id: "12345",
    date: "2024-01-15",
    status: "entregue",
    total: 1259.90,
    items: 3,
    products: [
      { name: "Chave Partida Softstarter 45A", quantity: 1, price: 2805.24 },
      { name: "Quadro De Comando Ce-200X200X120Mm", quantity: 2, price: 267.25 }
    ]
  },
  {
    id: "12344",
    date: "2024-01-10",
    status: "em_transito",
    total: 2656.58,
    items: 1,
    products: [
      { name: "Inversor de Frequência 0,75Cv G120C", quantity: 1, price: 2656.58 }
    ]
  },
  {
    id: "12343",
    date: "2024-01-05",
    status: "processando",
    total: 524.09,
    items: 1,
    products: [
      { name: "Luminária Led High Bay 150W Philips", quantity: 1, price: 524.09 }
    ]
  }
];

const getStatusInfo = (status: string) => {
  switch (status) {
    case "entregue":
      return {
        label: "Entregue",
        color: "bg-green-500",
        icon: CheckCircle
      };
    case "em_transito":
      return {
        label: "Em trânsito",
        color: "bg-blue-500",
        icon: Truck
      };
    case "processando":
      return {
        label: "Processando",
        color: "bg-yellow-500",
        icon: Clock
      };
    default:
      return {
        label: "Pendente",
        color: "bg-gray-500",
        icon: Package
      };
  }
};

export default function OrdersPage() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, loading, router]);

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
          <h1 className="text-white text-xl font-semibold">Meus Pedidos</h1>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Orders Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Package className="h-12 w-12 text-blue-600 mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-gray-800">3</h3>
              <p className="text-gray-600">Total de Pedidos</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Truck className="h-12 w-12 text-yellow-600 mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-gray-800">1</h3>
              <p className="text-gray-600">Em Andamento</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-gray-800">1</h3>
              <p className="text-gray-600">Entregues</p>
            </CardContent>
          </Card>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Histórico de Pedidos</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Filtrar
              </Button>
              <Button variant="outline" size="sm">
                Ordenar
              </Button>
            </div>
          </div>

          {mockOrders.map((order) => {
            const statusInfo = getStatusInfo(order.status);
            const StatusIcon = statusInfo.icon;

            return (
              <Card key={order.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div>
                        <CardTitle className="text-lg">Pedido #{order.id}</CardTitle>
                        <p className="text-sm text-gray-600">
                          Realizado em {new Date(order.date).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className={`${statusInfo.color} text-white flex items-center gap-1`}>
                        <StatusIcon className="h-3 w-3" />
                        {statusInfo.label}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Detalhes
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {order.products.map((product, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                        <div>
                          <p className="font-medium text-gray-800">{product.name}</p>
                          <p className="text-sm text-gray-600">Quantidade: {product.quantity}</p>
                        </div>
                        <p className="font-semibold text-gray-800">
                          R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                    ))}
                    <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                      <div>
                        <p className="text-sm text-gray-600">{order.items} {order.items === 1 ? 'item' : 'itens'}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-red-600">
                          R$ {order.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                        <p className="text-sm text-gray-600">Total do pedido</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200">
                    {order.status === "entregue" && (
                      <>
                        <Button variant="outline" size="sm">
                          Avaliar Produtos
                        </Button>
                        <Button variant="outline" size="sm">
                          Comprar Novamente
                        </Button>
                      </>
                    )}
                    {order.status === "em_transito" && (
                      <Button variant="outline" size="sm">
                        Rastrear Pedido
                      </Button>
                    )}
                    {order.status === "processando" && (
                      <Button variant="outline" size="sm" className="text-red-600 border-red-600 hover:bg-red-50">
                        Cancelar Pedido
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      Suporte
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Empty State - shown when no orders */}
        {mockOrders.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Package className="h-24 w-24 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Você ainda não fez nenhum pedido
              </h3>
              <p className="text-gray-600 mb-6">
                Explore nossos produtos e faça sua primeira compra!
              </p>
              <Link href="/">
                <Button className="bg-red-600 hover:bg-red-700">
                  Começar a Comprar
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
