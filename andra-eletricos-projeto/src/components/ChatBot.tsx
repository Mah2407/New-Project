'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  suggestions?: string[];
}

const QUICK_ANSWERS = {
  'horario': 'Nosso atendimento funciona de Segunda a Sexta das 8h às 18h, e Sábados das 8h às 12h.',
  'entrega': 'Entregamos em todo o Brasil! Frete grátis para compras acima de R$ 500,00. O prazo varia de 3 a 10 dias úteis.',
  'pagamento': 'Aceitamos PIX (5% desconto), cartão de crédito em até 6x sem juros, boleto bancário e transferência.',
  'garantia': 'Todos os produtos têm garantia do fabricante. Schneider: 2 anos, Siemens: 1 ano, Cemar: 1 ano.',
  'orcamento': 'Para orçamentos personalizados ou grandes quantidades, use nosso sistema de comparação ou entre em contato.',
  'instalacao': 'Recomendamos sempre a instalação por eletricista qualificado. Oferecemos suporte técnico.',
  'duvida_tecnica': 'Para dúvidas técnicas específicas, consulte as especificações do produto ou nossa central de atendimento.',
  'estoque': 'Produtos em estoque são enviados em até 1 dia útil. Verifique disponibilidade na página do produto.',
  'troca': 'Trocas e devoluções em até 7 dias. Produto deve estar na embalagem original e sem uso.',
  'cnpj': 'Vendemos para pessoa física e jurídica. Para CNPJ, entre em contato para condições especiais.'
};

const SUGGESTIONS = [
  'Horários de atendimento',
  'Como funciona a entrega?',
  'Formas de pagamento',
  'Garantia dos produtos',
  'Preciso de orçamento',
  'Dúvida sobre instalação',
  'Questão técnica',
  'Consultar estoque',
  'Política de trocas',
  'Compra para CNPJ'
];

const getBotResponse = (userMessage: string): { text: string; suggestions?: string[] } => {
  const message = userMessage.toLowerCase();

  if (message.includes('horario') || message.includes('atendimento') || message.includes('funciona')) {
    return { text: QUICK_ANSWERS.horario, suggestions: ['Formas de pagamento', 'Como funciona a entrega?'] };
  }

  if (message.includes('entrega') || message.includes('frete') || message.includes('envio')) {
    return { text: QUICK_ANSWERS.entrega, suggestions: ['Consultar estoque', 'Política de trocas'] };
  }

  if (message.includes('pagamento') || message.includes('pagar') || message.includes('cartao') || message.includes('pix')) {
    return { text: QUICK_ANSWERS.pagamento, suggestions: ['Garantia dos produtos', 'Compra para CNPJ'] };
  }

  if (message.includes('garantia') || message.includes('defeito')) {
    return { text: QUICK_ANSWERS.garantia, suggestions: ['Política de trocas', 'Questão técnica'] };
  }

  if (message.includes('orcamento') || message.includes('preco') || message.includes('quantidade')) {
    return { text: QUICK_ANSWERS.orcamento, suggestions: ['Compra para CNPJ', 'Consultar estoque'] };
  }

  if (message.includes('instalacao') || message.includes('instalar') || message.includes('montar')) {
    return { text: QUICK_ANSWERS.instalacao, suggestions: ['Questão técnica', 'Garantia dos produtos'] };
  }

  if (message.includes('tecnica') || message.includes('especifica') || message.includes('voltagem')) {
    return { text: QUICK_ANSWERS.duvida_tecnica, suggestions: ['Dúvida sobre instalação', 'Garantia dos produtos'] };
  }

  if (message.includes('estoque') || message.includes('disponivel') || message.includes('tem')) {
    return { text: QUICK_ANSWERS.estoque, suggestions: ['Como funciona a entrega?', 'Formas de pagamento'] };
  }

  if (message.includes('troca') || message.includes('devolucao') || message.includes('devolver')) {
    return { text: QUICK_ANSWERS.troca, suggestions: ['Garantia dos produtos', 'Horários de atendimento'] };
  }

  if (message.includes('cnpj') || message.includes('empresa') || message.includes('juridica')) {
    return { text: QUICK_ANSWERS.cnpj, suggestions: ['Preciso de orçamento', 'Formas de pagamento'] };
  }

  if (message.includes('ola') || message.includes('oi') || message.includes('bom dia') || message.includes('boa tarde')) {
    return {
      text: 'Olá! Sou o assistente virtual da Andra. Como posso ajudar você hoje?',
      suggestions: ['Horários de atendimento', 'Como funciona a entrega?', 'Formas de pagamento']
    };
  }

  return {
    text: 'Entendi! Para essa questão específica, recomendo que navegue pelo nosso site ou consulte os detalhes dos produtos. Posso ajudar com outras dúvidas?',
    suggestions: ['Horários de atendimento', 'Formas de pagamento', 'Como funciona a entrega?']
  };
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Olá! Sou o assistente virtual da Andra. Como posso ajudar você hoje?',
      sender: 'bot',
      timestamp: new Date(),
      suggestions: ['Horários de atendimento', 'Como funciona a entrega?', 'Formas de pagamento']
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse.text,
        sender: 'bot',
        timestamp: new Date(),
        suggestions: botResponse.suggestions
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg animate-pulse"
          size="lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
        <Badge className="absolute -top-2 -right-2 bg-red-500 text-white">
          <Bot className="h-3 w-3" />
        </Badge>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 sm:w-96">
      <Card className="shadow-2xl">
        <CardHeader className="bg-blue-600 text-white p-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <CardTitle className="text-sm">Assistente Andra</CardTitle>
              <Badge variant="secondary" className="bg-green-500 text-white text-xs">
                Online
              </Badge>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-blue-700 h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="h-80 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  <div className="flex items-start gap-2">
                    {message.sender === 'bot' && <Bot className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                    {message.sender === 'user' && <User className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                    <div className="text-sm">{message.text}</div>
                  </div>

                  {message.suggestions && (
                    <div className="mt-3 space-y-1">
                      {message.suggestions.map((suggestion, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="text-xs mr-1 mb-1 h-7"
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-lg max-w-[80%]">
                  <div className="flex items-center gap-2">
                    <Bot className="h-4 w-4" />
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t p-4">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Digite sua pergunta..."
                className="flex-1"
              />
              <Button type="submit" size="sm" className="bg-blue-600 hover:bg-blue-700">
                <Send className="h-4 w-4" />
              </Button>
            </form>

            <div className="mt-2 flex flex-wrap gap-1">
              {SUGGESTIONS.slice(0, 3).map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="text-xs h-6"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
