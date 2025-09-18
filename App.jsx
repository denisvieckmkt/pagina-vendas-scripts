import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { CheckCircle, MessageCircle, Instagram, Clock, Shield, Star, Zap, Target, Users, TrendingUp } from 'lucide-react'
import './App.css'

function App() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const scrollToOffer = () => {
    document.getElementById('offer-section').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-black text-white py-4 sticky top-0 z-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="bg-orange-500 text-white hover:bg-orange-600">
            🔥 OFERTA LIMITADA - ÚLTIMAS HORAS!
          </Badge>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 text-center bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-black mb-6 leading-tight">
            🚀 <span className="text-orange-500">200 SCRIPTS</span> DE VENDA PELO WHATSAPP E INSTAGRAM
          </h1>
          <h2 className="text-xl md:text-2xl text-gray-700 mb-8 font-medium">
            Transforme seu WhatsApp e Instagram em <span className="text-orange-500 font-bold">Máquinas de Vendas</span> com Mensagens que REALMENTE Convertem!
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            Cansado de enviar mensagens que são ignoradas? Deseja vender mais, mas não sabe como abordar seus clientes de forma eficaz? Seus problemas acabaram!
          </p>
          <Button 
            onClick={scrollToOffer}
            size="lg" 
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-xl font-bold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            QUERO MEUS 200 SCRIPTS AGORA! 🎯
          </Button>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-12">
            ✨ O Que Você Vai Receber:
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 border-orange-200 hover:border-orange-400 transition-colors">
              <CardContent className="p-6 text-center">
                <MessageCircle className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">100 Scripts para WhatsApp</h3>
                <p className="text-gray-600">Mensagens testadas e aprovadas para cada etapa da sua jornada de vendas.</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-orange-200 hover:border-orange-400 transition-colors">
              <CardContent className="p-6 text-center">
                <Instagram className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">100 Scripts para Instagram</h3>
                <p className="text-gray-600">Converta seguidores em clientes com abordagens irresistíveis.</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-orange-200 hover:border-orange-400 transition-colors">
              <CardContent className="p-6 text-center">
                <Target className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Scripts por Objetivo</h3>
                <p className="text-gray-600">Atração, Relacionamento e Fechamento – saiba exatamente o que dizer.</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-orange-200 hover:border-orange-400 transition-colors">
              <CardContent className="p-6 text-center">
                <Zap className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Produto 100% Digital</h3>
                <p className="text-gray-600">Acesso imediato após a compra. Comece a vender em minutos!</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-orange-200 hover:border-orange-400 transition-colors">
              <CardContent className="p-6 text-center">
                <Users className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Linguagem Simples</h3>
                <p className="text-gray-600">Fácil de aplicar, mesmo para iniciantes no marketing digital.</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-orange-200 hover:border-orange-400 transition-colors">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Resultados Comprovados</h3>
                <p className="text-gray-600">Scripts testados por milhares de empreendedores de sucesso.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-12">
            🌟 Benefícios que Você Terá:
          </h2>
          <div className="space-y-6">
            {[
              "Aumento Imediato nas Vendas: Utilize scripts que comprovadamente geram resultados.",
              "Economia de Tempo: Pare de quebrar a cabeça pensando no que escrever. Copie, cole e venda!",
              "Construção de Autoridade: Posicione-se como um especialista e ganhe a confiança dos seus clientes.",
              "Relacionamento Duradouro: Crie conexões genuínas que transformam clientes em fãs.",
              "Liberdade Geográfica: Venda de qualquer lugar, a qualquer hora, usando apenas seu celular.",
              "Baixo Investimento, Alto Retorno: Por apenas R$47,00, você terá em mãos um arsenal de vendas que vale ouro."
            ].map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-orange-500 mt-1 flex-shrink-0" />
                <p className="text-lg text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-12">
            💬 O Que Nossos Clientes Dizem:
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Ana P.",
                role: "Empreendedora Digital",
                text: "Eu estava perdida no WhatsApp, mas com esses scripts, minhas vendas triplicaram em um mês! Incrível!",
                rating: 5
              },
              {
                name: "Carlos S.",
                role: "Consultor de Vendas",
                text: "Nunca imaginei que seria tão fácil vender pelo Instagram. Os scripts de fechamento são matadores!",
                rating: 5
              },
              {
                name: "Mariana L.",
                role: "Iniciante no Marketing Digital",
                text: "Mesmo sem experiência, consegui aplicar e ver resultados. O investimento de R$47,00 foi o melhor que já fiz!",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="border-2 border-orange-200">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-orange-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                  <div>
                    <p className="font-bold text-black">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-12">
            💡 Como Funciona:
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">Compre Agora</h3>
              <p className="text-gray-600">Clique no botão abaixo e garanta seu acesso imediato.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">Receba na Hora</h3>
              <p className="text-gray-600">Seu material será enviado para seu e-mail logo após a confirmação do pagamento.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Aplique e Venda</h3>
              <p className="text-gray-600">Escolha o script ideal, copie, cole e veja suas vendas decolarem!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Urgency Section */}
      <section id="offer-section" className="py-16 px-4 bg-black text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            ⏳ Oferta Exclusiva e Limitada!
          </h2>
          <p className="text-xl mb-8">
            Esta é uma oferta especial por tempo limitado. O preço de R$47,00 pode subir a qualquer momento!
          </p>
          <div className="bg-orange-500 text-white p-6 rounded-lg mb-8 inline-block">
            <div className="flex items-center justify-center space-x-4 text-2xl font-bold">
              <div className="text-center">
                <div className="text-3xl">{timeLeft.hours.toString().padStart(2, '0')}</div>
                <div className="text-sm">HORAS</div>
              </div>
              <div>:</div>
              <div className="text-center">
                <div className="text-3xl">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                <div className="text-sm">MINUTOS</div>
              </div>
              <div>:</div>
              <div className="text-center">
                <div className="text-3xl">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                <div className="text-sm">SEGUNDOS</div>
              </div>
            </div>
          </div>
          <p className="text-lg text-orange-300 mb-8">
            Restam poucas unidades com este valor promocional!
          </p>
          
          {/* Price Section */}
          <div className="bg-white text-black p-8 rounded-lg mb-8 max-w-md mx-auto">
            <div className="text-center">
              <p className="text-gray-600 line-through text-xl mb-2">De R$ 197,00</p>
              <p className="text-4xl font-bold text-orange-500 mb-4">R$ 47,00</p>
              <p className="text-sm text-gray-600 mb-6">Pagamento único • Acesso imediato</p>
              <Button 
                size="lg" 
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 text-xl font-bold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                💰 QUERO MEUS 200 SCRIPTS AGORA!
              </Button>
            </div>
          </div>

          <p className="text-xl font-bold text-orange-300">
            Não Perca Mais Tempo! Chega de mensagens sem resposta e vendas perdidas.
          </p>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <Shield className="w-16 h-16 text-orange-500 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-8">
            ✅ Sua Compra é 100% Segura e Garantida!
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Estamos tão confiantes na eficácia dos nossos scripts que oferecemos uma garantia incondicional. 
            Se em 7 dias você não estiver satisfeito com os resultados, nós devolvemos seu dinheiro, sem perguntas! 
            Seu sucesso é a nossa prioridade.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-orange-500 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            🎯 Última Chance de Garantir Seus Scripts!
          </h2>
          <p className="text-xl mb-8">
            Não deixe essa oportunidade passar. Transforme suas vendas hoje mesmo!
          </p>
          <Button 
            size="lg" 
            className="bg-black hover:bg-gray-800 text-white px-12 py-6 text-2xl font-bold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            GARANTIR MEUS 200 SCRIPTS POR R$ 47,00! 🚀
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="text-gray-400">
            © 2024 200 Scripts de Venda. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

