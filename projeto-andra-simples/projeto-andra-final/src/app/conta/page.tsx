"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  User,
  Package,
  Heart,
  MapPin,
  Settings,
  ShoppingBag,
  CreditCard,
  Bell,
  ArrowLeft
} from "lucide-react";

export default function AccountPage() {
  const { user, isAuthenticated, loading } = useAuth();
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

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const accountOptions = [
    {
      title: "Meus Dados",
      description: "Gerencie suas informações pessoais",
      icon: User,
      href: "/conta/perfil",
      color: "text-blue-600"
    },
    {
      title: "Meus Pedidos",
      description: "Acompanhe seus pedidos e histórico",
      icon: Package,
      href: "/conta/pedidos",
      color: "text-green-600"
    },
    {
      title: "Favoritos",
      description: "Produtos que você salvou",
      icon: Heart,
      href: "/conta/favoritos",
      color: "text-red-600"
    },
    {
      title: "Endereços",
      description: "Gerencie seus endereços de entrega",
      icon: MapPin,
      href: "/conta/enderecos",
      color: "text-purple-600"
    },
    {
      title: "Cartões",
      description: "Gerencie seus métodos de pagamento",
      icon: CreditCard,
      href: "/conta/cartoes",
      color: "text-orange-600"
    },
    {
      title: "Configurações",
      description: "Preferências e configurações da conta",
      icon: Settings,
      href: "/conta/configuracoes",
      color: "text-gray-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-red-600 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-white hover:bg-red-700 px-3 py-2 rounded">
            <ArrowLeft className="h-5 w-5" />
            <span className="text-2xl font-bold">ANDRA</span>
          </Link>
          <h1 className="text-white text-xl font-semibold">Minha Conta</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-red-600 text-white text-xl">
                    {getInitials(user?.name || "U")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Olá, {user?.name?.split(" ")[0]}!
                  </h2>
                  <p className="text-gray-600">{user?.email}</p>
                  {user?.phone && (
                    <p className="text-sm text-gray-500">{user.phone}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Ações Rápidas</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <ShoppingBag className="h-12 w-12 text-red-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-800 mb-2">Continuar Comprando</h4>
                <p className="text-sm text-gray-600 mb-4">Explore nossos produtos</p>
                <Link href="/">
                  <Button className="bg-red-600 hover:bg-red-700">
                    Ver Produtos
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <Package className="h-12 w-12 text-green-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-800 mb-2">Últimos Pedidos</h4>
                <p className="text-sm text-gray-600 mb-4">Acompanhe suas compras</p>
                <Link href="/conta/pedidos">
                  <Button variant="outline">
                    Ver Pedidos
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <Heart className="h-12 w-12 text-red-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-800 mb-2">Lista de Desejos</h4>
                <p className="text-sm text-gray-600 mb-4">Produtos salvos</p>
                <Link href="/conta/favoritos">
                  <Button variant="outline">
                    Ver Favoritos
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Account Options */}
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Gerenciar Conta</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accountOptions.map((option) => {
              const IconComponent = option.icon;
              return (
                <Link key={option.href} href={option.href}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <IconComponent className={`h-8 w-8 ${option.color} flex-shrink-0`} />
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-1">
                            {option.title}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {option.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
