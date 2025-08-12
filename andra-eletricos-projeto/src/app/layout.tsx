import type { Metadata } from "next";
import "./globals.css";
import ClientBody from "./ClientBody";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { ComparisonProvider } from "@/contexts/ComparisonContext";

export const metadata: Metadata = {
  title: "Andra - Materiais Elétricos",
  description: "Loja especializada em materiais elétricos de qualidade",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <ClientBody>
        <AuthProvider>
          <CartProvider>
            <ComparisonProvider>
              {children}
            </ComparisonProvider>
          </CartProvider>
        </AuthProvider>
      </ClientBody>
    </html>
  );
}
