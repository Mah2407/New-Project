'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Calculator, Zap, TrendingUp, Info, Plus, Trash2 } from "lucide-react";
import Link from "next/link";

interface Appliance {
  id: string;
  name: string;
  power: number; // watts
  hoursPerDay: number;
  daysPerMonth: number;
  quantity: number;
}

interface CalculationResult {
  dailyConsumption: number; // kWh
  monthlyConsumption: number; // kWh
  monthlyCost: number; // R$
  annualCost: number; // R$
}

const PRESET_APPLIANCES = [
  { name: 'Lâmpada LED 9W', power: 9 },
  { name: 'Lâmpada LED 12W', power: 12 },
  { name: 'Lâmpada Fluorescente 20W', power: 20 },
  { name: 'Lâmpada Incandescente 60W', power: 60 },
  { name: 'Televisão LCD 32"', power: 120 },
  { name: 'Televisão LED 42"', power: 180 },
  { name: 'Geladeira', power: 350 },
  { name: 'Freezer', power: 200 },
  { name: 'Ar Condicionado 9000 BTU', power: 1200 },
  { name: 'Ar Condicionado 12000 BTU', power: 1600 },
  { name: 'Ar Condicionado 18000 BTU', power: 2400 },
  { name: 'Chuveiro Elétrico', power: 5500 },
  { name: 'Ferro de Passar', power: 1200 },
  { name: 'Micro-ondas', power: 1300 },
  { name: 'Máquina de Lavar', power: 500 },
  { name: 'Computador Desktop', power: 300 },
  { name: 'Notebook', power: 65 },
  { name: 'Ventilador de Teto', power: 120 },
  { name: 'Cafeteira Elétrica', power: 800 },
  { name: 'Aspirador de Pó', power: 1400 }
];

const TARIFF_CLASSES = [
  { value: 'residential', label: 'Residencial', price: 0.656 },
  { value: 'commercial', label: 'Comercial', price: 0.789 },
  { value: 'industrial', label: 'Industrial', price: 0.542 }
];

export default function CalculatorPage() {
  const [appliances, setAppliances] = useState<Appliance[]>([]);
  const [newAppliance, setNewAppliance] = useState({
    name: '',
    power: '',
    hoursPerDay: '',
    daysPerMonth: '',
    quantity: '1'
  });
  const [tariffClass, setTariffClass] = useState('residential');
  const [tariffPrice, setTariffPrice] = useState('0.656');
  const [results, setResults] = useState<CalculationResult>({
    dailyConsumption: 0,
    monthlyConsumption: 0,
    monthlyCost: 0,
    annualCost: 0
  });

  useEffect(() => {
    calculateConsumption();
  }, [appliances, tariffPrice]);

  const calculateConsumption = () => {
    const totalDailyKWh = appliances.reduce((total, appliance) => {
      const dailyKWh = (appliance.power * appliance.hoursPerDay * appliance.quantity) / 1000;
      return total + dailyKWh;
    }, 0);

    const totalMonthlyKWh = appliances.reduce((total, appliance) => {
      const monthlyKWh = (appliance.power * appliance.hoursPerDay * appliance.daysPerMonth * appliance.quantity) / 1000;
      return total + monthlyKWh;
    }, 0);

    const price = parseFloat(tariffPrice);
    const monthlyCost = totalMonthlyKWh * price;
    const annualCost = monthlyCost * 12;

    setResults({
      dailyConsumption: totalDailyKWh,
      monthlyConsumption: totalMonthlyKWh,
      monthlyCost,
      annualCost
    });
  };

  const addAppliance = () => {
    if (!newAppliance.name || !newAppliance.power || !newAppliance.hoursPerDay || !newAppliance.daysPerMonth) {
      alert('Preencha todos os campos');
      return;
    }

    const appliance: Appliance = {
      id: Date.now().toString(),
      name: newAppliance.name,
      power: parseFloat(newAppliance.power),
      hoursPerDay: parseFloat(newAppliance.hoursPerDay),
      daysPerMonth: parseFloat(newAppliance.daysPerMonth),
      quantity: parseInt(newAppliance.quantity)
    };

    setAppliances([...appliances, appliance]);
    setNewAppliance({
      name: '',
      power: '',
      hoursPerDay: '',
      daysPerMonth: '',
      quantity: '1'
    });
  };

  const removeAppliance = (id: string) => {
    setAppliances(appliances.filter(app => app.id !== id));
  };

  const addPresetAppliance = (preset: typeof PRESET_APPLIANCES[0]) => {
    const appliance: Appliance = {
      id: Date.now().toString(),
      name: preset.name,
      power: preset.power,
      hoursPerDay: 4, // default
      daysPerMonth: 30, // default
      quantity: 1
    };
    setAppliances([...appliances, appliance]);
  };

  const updateAppliance = (id: string, field: keyof Appliance, value: string | number) => {
    setAppliances(appliances.map(app =>
      app.id === id ? { ...app, [field]: value } : app
    ));
  };

  const handleTariffChange = (value: string) => {
    setTariffClass(value);
    const tariff = TARIFF_CLASSES.find(t => t.value === value);
    if (tariff) {
      setTariffPrice(tariff.price.toString());
    }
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
          <h1 className="text-white text-xl font-semibold">Calculadora de Consumo Elétrico</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <Calculator className="h-16 w-16 text-red-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Calculadora de Consumo Elétrico
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Calcule o consumo e o custo de energia elétrica dos seus equipamentos.
            Planeje seu orçamento e identifique oportunidades de economia.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Configuration Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tariff Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Configuração da Tarifa
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Classe de Consumo</label>
                    <Select value={tariffClass} onValueChange={handleTariffChange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {TARIFF_CLASSES.map(tariff => (
                          <SelectItem key={tariff.value} value={tariff.value}>
                            {tariff.label} - R$ {tariff.price}/kWh
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Preço do kWh (R$)</label>
                    <Input
                      type="number"
                      step="0.001"
                      value={tariffPrice}
                      onChange={(e) => setTariffPrice(e.target.value)}
                      placeholder="0.656"
                    />
                  </div>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <p className="font-medium mb-1">Dica:</p>
                      <p>Verifique o valor do kWh na sua conta de energia elétrica para um cálculo mais preciso.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Add New Appliance */}
            <Card>
              <CardHeader>
                <CardTitle>Adicionar Equipamento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nome do Equipamento</label>
                    <Input
                      value={newAppliance.name}
                      onChange={(e) => setNewAppliance(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Ex: Televisão"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Potência (W)</label>
                    <Input
                      type="number"
                      value={newAppliance.power}
                      onChange={(e) => setNewAppliance(prev => ({ ...prev, power: e.target.value }))}
                      placeholder="120"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Horas/Dia</label>
                    <Input
                      type="number"
                      step="0.5"
                      value={newAppliance.hoursPerDay}
                      onChange={(e) => setNewAppliance(prev => ({ ...prev, hoursPerDay: e.target.value }))}
                      placeholder="4"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Dias/Mês</label>
                    <Input
                      type="number"
                      value={newAppliance.daysPerMonth}
                      onChange={(e) => setNewAppliance(prev => ({ ...prev, daysPerMonth: e.target.value }))}
                      placeholder="30"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Quantidade</label>
                    <Input
                      type="number"
                      value={newAppliance.quantity}
                      onChange={(e) => setNewAppliance(prev => ({ ...prev, quantity: e.target.value }))}
                      placeholder="1"
                    />
                  </div>
                </div>
                <Button onClick={addAppliance} className="bg-red-600 hover:bg-red-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar Equipamento
                </Button>
              </CardContent>
            </Card>

            {/* Preset Appliances */}
            <Card>
              <CardHeader>
                <CardTitle>Equipamentos Pré-definidos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                  {PRESET_APPLIANCES.map((preset, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => addPresetAppliance(preset)}
                      className="text-xs justify-start"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      {preset.name}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Appliances List */}
            {appliances.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Seus Equipamentos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {appliances.map((appliance) => (
                      <div key={appliance.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold">{appliance.name}</h3>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeAppliance(appliance.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          <div>
                            <label className="block text-xs font-medium mb-1">Potência (W)</label>
                            <Input
                              type="number"
                              value={appliance.power}
                              onChange={(e) => updateAppliance(appliance.id, 'power', parseFloat(e.target.value))}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium mb-1">Horas/Dia</label>
                            <Input
                              type="number"
                              step="0.5"
                              value={appliance.hoursPerDay}
                              onChange={(e) => updateAppliance(appliance.id, 'hoursPerDay', parseFloat(e.target.value))}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium mb-1">Dias/Mês</label>
                            <Input
                              type="number"
                              value={appliance.daysPerMonth}
                              onChange={(e) => updateAppliance(appliance.id, 'daysPerMonth', parseFloat(e.target.value))}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium mb-1">Quantidade</label>
                            <Input
                              type="number"
                              value={appliance.quantity}
                              onChange={(e) => updateAppliance(appliance.id, 'quantity', parseInt(e.target.value))}
                            />
                          </div>
                        </div>
                        <div className="mt-3 text-sm text-gray-600">
                          Consumo mensal: {((appliance.power * appliance.hoursPerDay * appliance.daysPerMonth * appliance.quantity) / 1000).toFixed(2)} kWh
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Resultados
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    R$ {results.monthlyCost.toFixed(2)}
                  </div>
                  <p className="text-gray-600">Custo mensal estimado</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Consumo diário:</span>
                    <span className="font-semibold">{results.dailyConsumption.toFixed(2)} kWh</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Consumo mensal:</span>
                    <span className="font-semibold">{results.monthlyConsumption.toFixed(2)} kWh</span>
                  </div>
                  <div className="flex justify-between items-center border-t pt-3">
                    <span className="text-sm text-gray-600">Custo anual:</span>
                    <span className="font-semibold text-lg">R$ {results.annualCost.toFixed(2)}</span>
                  </div>
                </div>

                {results.monthlyConsumption > 0 && (
                  <div className="pt-4 border-t">
                    <h4 className="font-semibold mb-3">Dicas de Economia</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-start gap-2">
                        <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">LED</Badge>
                        <p>Substitua lâmpadas incandescentes por LED para economizar até 80%</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs">A/C</Badge>
                        <p>Use o ar condicionado em 23°C para maior eficiência energética</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <Badge variant="secondary" className="bg-purple-100 text-purple-800 text-xs">STANDBY</Badge>
                        <p>Desligue equipamentos do modo standby quando não usar</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Equipment Breakdown */}
            {appliances.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Consumo por Equipamento</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {appliances
                      .map(appliance => ({
                        ...appliance,
                        monthlyConsumption: (appliance.power * appliance.hoursPerDay * appliance.daysPerMonth * appliance.quantity) / 1000,
                        monthlyCost: ((appliance.power * appliance.hoursPerDay * appliance.daysPerMonth * appliance.quantity) / 1000) * parseFloat(tariffPrice)
                      }))
                      .sort((a, b) => b.monthlyCost - a.monthlyCost)
                      .map(appliance => (
                        <div key={appliance.id} className="flex justify-between items-center text-sm">
                          <span className="truncate">{appliance.name}</span>
                          <div className="text-right">
                            <div className="font-semibold">R$ {appliance.monthlyCost.toFixed(2)}</div>
                            <div className="text-xs text-gray-500">{appliance.monthlyConsumption.toFixed(1)} kWh</div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
