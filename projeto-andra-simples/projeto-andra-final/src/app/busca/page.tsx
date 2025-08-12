'use client';

import { useState, useEffect, Suspense } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, Filter, X, Grid, List } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from 'next/navigation';
import ProductCard from "@/components/ProductCard";
import { products, Product } from "@/lib/products";

interface SearchFilters {
  query: string;
  category: string;
  brand: string[];
  priceRange: [number, number];
  inStock: boolean;
  sortBy: string;
}

const CATEGORIES = ['Todos', 'Disjuntores', 'Soft Starters', 'Inversores', 'Quadros', 'Automação'];
const BRANDS = ['Schneider Electric', 'Siemens', 'WEG', 'Cemar', '3M', 'Alumbra'];
const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevância' },
  { value: 'price-asc', label: 'Menor Preço' },
  { value: 'price-desc', label: 'Maior Preço' },
  { value: 'name-asc', label: 'Nome A-Z' },
  { value: 'name-desc', label: 'Nome Z-A' },
  { value: 'newest', label: 'Mais Recentes' }
];

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState<SearchFilters>({
    query: searchParams?.get('q') || '',
    category: 'Todos',
    brand: [],
    priceRange: [0, 10000],
    inStock: false,
    sortBy: 'relevance'
  });

  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    filterProducts();
  }, [filters]);

  const filterProducts = () => {
    let filtered = [...products];

    // Filter by search query
    if (filters.query) {
      const query = filters.query.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.tags.some((tag: string) => tag.toLowerCase().includes(query))
      );
    }

    // Filter by category
    if (filters.category !== 'Todos') {
      filtered = filtered.filter(product =>
        product.category.toLowerCase().includes(filters.category.toLowerCase())
      );
    }

    // Filter by brand
    if (filters.brand.length > 0) {
      filtered = filtered.filter(product =>
        filters.brand.includes(product.brand)
      );
    }

    // Filter by price range
    filtered = filtered.filter(product =>
      product.currentPrice >= filters.priceRange[0] &&
      product.currentPrice <= filters.priceRange[1]
    );

    // Filter by stock
    if (filters.inStock) {
      filtered = filtered.filter(product => product.inStock);
    }

    // Sort products
    switch (filters.sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.currentPrice - b.currentPrice);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.currentPrice - a.currentPrice);
        break;
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        // Keep original order for relevance
        break;
    }

    setFilteredProducts(filtered);
  };

  const updateFilters = (key: keyof SearchFilters, value: string | string[] | [number, number] | boolean) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleBrand = (brand: string) => {
    setFilters(prev => ({
      ...prev,
      brand: prev.brand.includes(brand)
        ? prev.brand.filter(b => b !== brand)
        : [...prev.brand, brand]
    }));
  };

  const clearFilters = () => {
    setFilters({
      query: '',
      category: 'Todos',
      brand: [],
      priceRange: [0, 10000],
      inStock: false,
      sortBy: 'relevance'
    });
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.category !== 'Todos') count++;
    if (filters.brand.length > 0) count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 10000) count++;
    if (filters.inStock) count++;
    return count;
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
          <h1 className="text-white text-xl font-semibold">Busca de Produtos</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Input
                type="search"
                placeholder="Buscar produtos, marcas ou categorias..."
                value={filters.query}
                onChange={(e) => updateFilters('query', e.target.value)}
                className="pl-12 h-12 text-lg"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="h-12 px-6 relative"
            >
              <Filter className="h-5 w-5 mr-2" />
              Filtros
              {getActiveFiltersCount() > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full p-0 flex items-center justify-center">
                  {getActiveFiltersCount()}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className={`lg:block ${showFilters ? 'block' : 'hidden'}`}>
            <Card className="sticky top-6">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Filtros</CardTitle>
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Limpar
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Categories */}
                <div>
                  <h3 className="font-semibold mb-3">Categoria</h3>
                  <Select value={filters.category} onValueChange={(value) => updateFilters('category', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map(category => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Brands */}
                <div>
                  <h3 className="font-semibold mb-3">Marcas</h3>
                  <div className="space-y-2">
                    {BRANDS.map(brand => (
                      <div key={brand} className="flex items-center space-x-2">
                        <Checkbox
                          id={brand}
                          checked={filters.brand.includes(brand)}
                          onCheckedChange={() => toggleBrand(brand)}
                        />
                        <label htmlFor={brand} className="text-sm cursor-pointer">
                          {brand}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-semibold mb-3">Faixa de Preço</h3>
                  <div className="space-y-4">
                    <Slider
                      value={filters.priceRange}
                      onValueChange={(value) => updateFilters('priceRange', value as [number, number])}
                      max={10000}
                      step={100}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>R$ {filters.priceRange[0].toLocaleString('pt-BR')}</span>
                      <span>R$ {filters.priceRange[1].toLocaleString('pt-BR')}</span>
                    </div>
                  </div>
                </div>

                {/* Stock Filter */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="inStock"
                    checked={filters.inStock}
                    onCheckedChange={(checked) => updateFilters('inStock', checked)}
                  />
                  <label htmlFor="inStock" className="text-sm cursor-pointer">
                    Apenas produtos em estoque
                  </label>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold">
                  {filteredProducts.length} produto(s) encontrado(s)
                </h2>
                {filters.query && (
                  <p className="text-gray-600">
                    Resultados para: "<strong>{filters.query}</strong>"
                  </p>
                )}
              </div>

              <div className="flex items-center gap-4">
                <Select value={filters.sortBy} onValueChange={(value) => updateFilters('sortBy', value)}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SORT_OPTIONS.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="flex border rounded">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="rounded-r-none"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="rounded-l-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {getActiveFiltersCount() > 0 && (
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {filters.category !== 'Todos' && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {filters.category}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => updateFilters('category', 'Todos')}
                      />
                    </Badge>
                  )}
                  {filters.brand.map(brand => (
                    <Badge key={brand} variant="secondary" className="flex items-center gap-1">
                      {brand}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => toggleBrand(brand)}
                      />
                    </Badge>
                  ))}
                  {(filters.priceRange[0] > 0 || filters.priceRange[1] < 10000) && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      R$ {filters.priceRange[0]} - R$ {filters.priceRange[1]}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => updateFilters('priceRange', [0, 10000])}
                      />
                    </Badge>
                  )}
                  {filters.inStock && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      Em estoque
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => updateFilters('inStock', false)}
                      />
                    </Badge>
                  )}
                </div>
              </div>
            )}

            {/* Products Grid/List */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Nenhum produto encontrado
                </h3>
                <p className="text-gray-600 mb-4">
                  Tente ajustar os filtros ou buscar por outros termos
                </p>
                <Button onClick={clearFilters}>
                  Limpar Filtros
                </Button>
              </div>
            ) : (
              <div className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }>
                {filteredProducts.map((product: Product) => (
                  <div key={product.id}>
                    {viewMode === 'grid' ? (
                      <ProductCard
                        id={product.id}
                        name={product.name}
                        image={product.images[0]}
                        currentPrice={product.currentPrice}
                        originalPrice={product.originalPrice}
                        discount={product.discount}
                        brand={product.brand}
                      />
                    ) : (
                      <Card className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex gap-4">
                            <div className="w-24 h-24 bg-gray-200 rounded flex-shrink-0">
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover rounded"
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold text-lg line-clamp-2">
                                  <Link href={`/produto/${product.id}`} className="hover:text-red-600">
                                    {product.name}
                                  </Link>
                                </h3>
                                <div className="text-right">
                                  {product.originalPrice && (
                                    <div className="text-gray-400 line-through text-sm">
                                      R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                    </div>
                                  )}
                                  <div className="text-red-600 font-bold text-xl">
                                    R$ {product.currentPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline">{product.brand}</Badge>
                                <Badge variant="outline">{product.category}</Badge>
                                {product.discount && (
                                  <Badge className="bg-red-600 text-white">
                                    {product.discount}% OFF
                                  </Badge>
                                )}
                              </div>
                              <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                                {product.description}
                              </p>
                              <div className="flex justify-between items-center">
                                <Badge variant={product.inStock ? 'default' : 'destructive'}>
                                  {product.inStock ? 'Em estoque' : 'Indisponível'}
                                </Badge>
                                <Button size="sm" className="bg-red-600 hover:bg-red-700">
                                  Ver Detalhes
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">Carregando...</div>}>
      <SearchPageContent />
    </Suspense>
  );
}
