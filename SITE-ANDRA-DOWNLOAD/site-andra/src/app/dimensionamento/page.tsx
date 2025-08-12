'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, Calculator, Zap, Settings, AlertTriangle, CheckCircle, Plus, Trash2 } from "lucide-react";
import Link from "next/link";

interface Circuit {
  id: string;
  name: string;
  power: number; // watts
  voltage: number; // volts
  phases: number; // 1 = monofásico, 2 = bifásico, 3 = trifásico
  powerFactor: number; // fator de potência
  quantity: number;
  type: 'lighting' | 'outlet' | 'motor' | 'hvac' | 'other';
}

interface CalculationResult {
  totalPower: number;
  totalCurrent: number;
  demandCurrent: number;
  mainBreakerCurrent: number;
  busbarsSize: string;
  recommendedPanel: string;
  circuitBreakerRatings: { [key: string]: number };
  wireSizes: { [key: string]: string };
  conduitSize: string;
  panelDimensions: string;
}

const CIRCUIT_TYPES = [
  { value: 'lighting', label: 'Iluminação', factor: 1.0 },
  { value: 'outlet', label: 'Tomadas', factor: 0.8 },
  { value: 'motor', label: 'Motores', factor: 0.85 },
  { value: 'hvac', label: 'Ar Condicionado', factor: 0.9 },
  { value: 'other', label: 'Outros', factor: 0.8 }
];

const VOLTAGE_OPTIONS = [
  { value: 127, label: '127V (Monofásico)' },
  { value: 220, label: '220V (Monofásico/Bifásico)' },
  { value: 380, label: '380V (Trifásico)' },
  { value: 440, label: '440V (Trifásico)' }
];

const DEMAND_FACTORS = {
  lighting: { base: 100, additional: 75 }, // primeiros 3000W a 100%, restante a 75%
  outlet: { base: 100, additional: 50 }, // primeiros 1500W a 100%, restante a 50%
  motor: { base: 100, additional: 100 }, // todos a 100%
  hvac: { base: 100, additional: 100 }, // todos a 100%
  other: { base: 100, additional: 80 }
};

const WIRE_SIZES = [
  { current: 15, size: '1.5mm²' },
  { current: 20, size: '2.5mm²' },
  { current: 25, size: '4mm²' },
  { current: 32, size: '6mm²' },
  { current: 40, size: '10mm²' },
  { current: 50, size: '16mm²' },
  { current: 63, size: '25mm²' },
  { current: 80, size: '35mm²' },
  { current: 100, size: '50mm²' },
  { current: 125, size: '70mm²' },
  { current: 160, size: '95mm²' },
  { current: 200, size: '120mm²' }
];

const PANEL_RECOMMENDATIONS = [
  { maxCurrent: 63, size: 'CE-300x200x120mm', circuits: 12 },
  { maxCurrent: 100, size: 'CE-400x300x150mm', circuits: 18 },
  { maxCurrent: 160, size: 'CE-600x400x200mm', circuits: 24 },
  { maxCurrent: 250, size: 'CE-800x600x250mm', circuits: 36 },
  { maxCurrent: 400, size: 'CE-1000x800x300mm', circuits: 48 },
  { maxCurrent: 630, size: 'CE-1200x1000x350mm', circuits: 60 }
];

export default function DimensionamentPage() {
  const [circuits, setCircuits] = useState<Circuit[]>([]);
  const [newCircuit, setNewCircuit] = useState({
    name: '',
    power: '',
    voltage: '220',
    phases: '1',
    powerFactor: '0.85',
    quantity: '1',
    type: 'lighting'
  });
  const [installationType, setInstallationType] = useState('residential');
  const [includeExpansion, setIncludeExpansion] = useState(true);
  const [expansionFactor, setExpansionFactor] = useState('1.25');
  const [results, setResults] = useState<CalculationResult | null>(null);

  useEffect(() => {
    if (circuits.length > 0) {
      calculateDimensioning();
    }
  }, [circuits, includeExpansion, expansionFactor]);

  const addCircuit = () => {
    if (!newCircuit.name || !newCircuit.power) {
      alert('Preencha o nome e a potência do circuito');
      return;
    }

    const circuit: Circuit = {
      id: Date.now().toString(),
      name: newCircuit.name,
      power: parseFloat(newCircuit.power),
      voltage: parseInt(newCircuit.voltage),
      phases: parseInt(newCircuit.phases),
      powerFactor: parseFloat(newCircuit.powerFactor),
      quantity: parseInt(newCircuit.quantity),
      type: newCircuit.type as Circuit['type']
    };

    setCircuits([...circuits, circuit]);
    setNewCircuit({
      name: '',
      power: '',
      voltage: '220',
      phases: '1',
      powerFactor: '0.85',
      quantity: '1',
      type: 'lighting'
    });
  };

  const removeCircuit = (id: string) => {
    setCircuits(circuits.filter(c => c.id !== id));
  };

  const updateCircuit = (id: string, field: keyof Circuit, value: string | number) => {
    setCircuits(circuits.map(c =>
      c.id === id ? { ...c, [field]: value } : c
    ));
  };

  const calculateDemandFactor = (type: Circuit['type'], totalPower: number): number => {
    const factors = DEMAND_FACTORS[type];
    const baseLimit = type === 'lighting' ? 3000 : 1500;

    if (totalPower <= baseLimit) {
      return totalPower * (factors.base / 100);
    } else {
      return baseLimit * (factors.base / 100) + (totalPower - baseLimit) * (factors.additional / 100);
    }
  };

  const calculateCurrent = (power: number, voltage: number, phases: number, powerFactor: number): number => {
    if (phases === 1) {
      return power / (voltage * powerFactor);
    } else if (phases === 3) {
      return power / (Math.sqrt(3) * voltage * powerFactor);
    }
    return power / (voltage * powerFactor); // bifásico
  };

  const getWireSize = (current: number): string => {
    const wire = WIRE_SIZES.find(w => w.current >= current * 1.25); // margem de segurança 25%
    return wire ? wire.size : '150mm²+';
  };

  const getBreakerRating = (current: number): number => {
    const standardRatings = [6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250];
    return standardRatings.find(rating => rating >= current * 1.25) || 250;
  };

  const calculateDimensioning = () => {
    if (circuits.length === 0) return;

    // Agrupar circuitos por tipo para aplicar fatores de demanda
    const circuitsByType = circuits.reduce((acc, circuit) => {
      if (!acc[circuit.type]) acc[circuit.type] = [];
      acc[circuit.type].push(circuit);
      return acc;
    }, {} as { [key: string]: Circuit[] });

    let totalDemandPower = 0;
    const circuitBreakerRatings: { [key: string]: number } = {};
    const wireSizes: { [key: string]: string } = {};

    // Calcular demanda por tipo
    Object.entries(circuitsByType).forEach(([type, typeCircuits]) => {
      const typeTotalPower = typeCircuits.reduce((sum, circuit) =>
        sum + (circuit.power * circuit.quantity), 0
      );
      const demandPower = calculateDemandFactor(type as Circuit['type'], typeTotalPower);
      totalDemandPower += demandPower;
    });

    // Calcular corrente total
    const avgVoltage = circuits.reduce((sum, c) => sum + c.voltage, 0) / circuits.length;
    const avgPhases = Math.round(circuits.reduce((sum, c) => sum + c.phases, 0) / circuits.length);
    const avgPowerFactor = circuits.reduce((sum, c) => sum + c.powerFactor, 0) / circuits.length;

    const totalCurrent = calculateCurrent(totalDemandPower, avgVoltage, avgPhases, avgPowerFactor);

    // Aplicar fator de expansão
    const expansionFactorNum = parseFloat(expansionFactor);
    const demandCurrent = includeExpansion ? totalCurrent * expansionFactorNum : totalCurrent;

    // Calcular disjuntor geral
    const mainBreakerCurrent = getBreakerRating(demandCurrent);

    // Calcular disjuntores e cabos dos circuitos
    circuits.forEach(circuit => {
      const circuitCurrent = calculateCurrent(
        circuit.power * circuit.quantity,
        circuit.voltage,
        circuit.phases,
        circuit.powerFactor
      );

      circuitBreakerRatings[circuit.id] = getBreakerRating(circuitCurrent);
      wireSizes[circuit.id] = getWireSize(circuitCurrent);
    });

    // Recomendar barramento
    let busbarsSize = '25mm²';
    if (demandCurrent > 63) busbarsSize = '50mm²';
    if (demandCurrent > 100) busbarsSize = '70mm²';
    if (demandCurrent > 160) busbarsSize = '95mm²';
    if (demandCurrent > 250) busbarsSize = '120mm²';

    // Recomendar quadro
    const panel = PANEL_RECOMMENDATIONS.find(p => p.maxCurrent >= demandCurrent) ||
                  PANEL_RECOMMENDATIONS[PANEL_RECOMMENDATIONS.length - 1];

    // Calcular eletroduto
    let conduitSize = '20mm';
    const totalCircuits = circuits.length;
    if (totalCircuits > 3) conduitSize = '25mm';
    if (totalCircuits > 6) conduitSize = '32mm';
    if (totalCircuits > 9) conduitSize = '40mm';
    if (totalCircuits > 15) conduitSize = '50mm';

    setResults({
      totalPower: circuits.reduce((sum, c) => sum + (c.power * c.quantity), 0),
      totalCurrent,
      demandCurrent,
      mainBreakerCurrent,
      busbarsSize,
      recommendedPanel: panel.size,
      circuitBreakerRatings,
      wireSizes,
      conduitSize,
      panelDimensions: panel.size
    });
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
          <h1 className="text-white text-xl font-semibold">Dimensionamento de Quadros Elétricos</h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <Settings className="h-16 w-16 text-red-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Calculadora de Dimensionamento
          </h1>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            Calcule o dimensionamento completo de quadros elétricos conforme NBR 5410.
            Determine barramentos, disjuntores, cabos e especificações técnicas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Configuration Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Project Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Configurações do Projeto
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Tipo de Instalação</label>
                    <Select value={installationType} onValueChange={setInstallationType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="residential">Residencial</SelectItem>
                        <SelectItem value="commercial">Comercial</SelectItem>
                        <SelectItem value="industrial">Industrial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="expansion"
                      checked={includeExpansion}
                      onCheckedChange={(checked) => setIncludeExpansion(checked === true)}
                    />
                    <label htmlFor="expansion" className="text-sm font-medium">
                      Incluir margem de expansão
                    </label>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Fator de Expansão</label>
                    <Input
                      type="number"
                      step="0.1"
                      value={expansionFactor}
                      onChange={(e) => setExpansionFactor(e.target.value)}
                      disabled={!includeExpansion}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Add Circuit */}
            <Card>
              <CardHeader>
                <CardTitle>Adicionar Circuito</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-7 gap-4">
                  <div className="lg:col-span-2">
                    <label className="block text-sm font-medium mb-2">Nome do Circuito</label>
                    <Input
                      value={newCircuit.name}
                      onChange={(e) => setNewCircuit(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Ex: Iluminação Sala"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Potência (W)</label>
                    <Input
                      type="number"
                      value={newCircuit.power}
                      onChange={(e) => setNewCircuit(prev => ({ ...prev, power: e.target.value }))}
                      placeholder="1200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Tensão</label>
                    <Select value={newCircuit.voltage} onValueChange={(value) => setNewCircuit(prev => ({ ...prev, voltage: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {VOLTAGE_OPTIONS.map(option => (
                          <SelectItem key={option.value} value={option.value.toString()}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Tipo</label>
                    <Select value={newCircuit.type} onValueChange={(value) => setNewCircuit(prev => ({ ...prev, type: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {CIRCUIT_TYPES.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Fator Potência</label>
                    <Input
                      type="number"
                      step="0.01"
                      min="0.1"
                      max="1"
                      value={newCircuit.powerFactor}
                      onChange={(e) => setNewCircuit(prev => ({ ...prev, powerFactor: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Quantidade</label>
                    <Input
                      type="number"
                      min="1"
                      value={newCircuit.quantity}
                      onChange={(e) => setNewCircuit(prev => ({ ...prev, quantity: e.target.value }))}
                    />
                  </div>
                </div>
                <Button onClick={addCircuit} className="bg-red-600 hover:bg-red-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar Circuito
                </Button>
              </CardContent>
            </Card>

            {/* Circuits List */}
            {circuits.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Circuitos do Projeto</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {circuits.map((circuit) => (
                      <div key={circuit.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{circuit.name}</h3>
                            <Badge variant="outline">
                              {CIRCUIT_TYPES.find(t => t.value === circuit.type)?.label}
                            </Badge>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeCircuit(circuit.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
                          <div>
                            <span className="font-medium">Potência:</span>
                            <div>{circuit.power * circuit.quantity}W</div>
                          </div>
                          <div>
                            <span className="font-medium">Tensão:</span>
                            <div>{circuit.voltage}V</div>
                          </div>
                          <div>
                            <span className="font-medium">Corrente:</span>
                            <div>
                              {calculateCurrent(
                                circuit.power * circuit.quantity,
                                circuit.voltage,
                                circuit.phases,
                                circuit.powerFactor
                              ).toFixed(1)}A
                            </div>
                          </div>
                          <div>
                            <span className="font-medium">FP:</span>
                            <div>{circuit.powerFactor}</div>
                          </div>
                          <div>
                            <span className="font-medium">Qtd:</span>
                            <div>{circuit.quantity}</div>
                          </div>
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
            {results ? (
              <>
                <Card className="sticky top-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calculator className="h-5 w-5" />
                      Resultados do Dimensionamento
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600 mb-1">
                        {results.mainBreakerCurrent}A
                      </div>
                      <p className="text-gray-600 text-sm">Disjuntor Geral</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Potência Total:</span>
                        <span className="font-semibold">{results.totalPower.toFixed(0)}W</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Corrente Total:</span>
                        <span className="font-semibold">{results.totalCurrent.toFixed(1)}A</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Corrente Demanda:</span>
                        <span className="font-semibold">{results.demandCurrent.toFixed(1)}A</span>
                      </div>
                      <div className="flex justify-between items-center border-t pt-3">
                        <span className="text-sm text-gray-600">Barramento:</span>
                        <span className="font-semibold">{results.busbarsSize}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Eletroduto:</span>
                        <span className="font-semibold">{results.conduitSize}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Quadro Recomendado</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <Badge className="bg-green-600 text-white mb-3">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Cemar
                      </Badge>
                      <h3 className="font-semibold text-lg mb-2">
                        {results.recommendedPanel}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Quadro metálico para até {results.mainBreakerCurrent}A
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Especificações por Circuito</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {circuits.map((circuit) => (
                        <div key={circuit.id} className="text-sm">
                          <div className="font-medium truncate">{circuit.name}</div>
                          <div className="flex justify-between text-gray-600">
                            <span>Disjuntor: {results.circuitBreakerRatings[circuit.id]}A</span>
                            <span>Cabo: {results.wireSizes[circuit.id]}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="sticky top-6">
                <CardContent className="text-center py-12">
                  <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">
                    Adicione circuitos para ver o dimensionamento
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
