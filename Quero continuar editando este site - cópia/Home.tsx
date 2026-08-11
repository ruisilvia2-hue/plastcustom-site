import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Home() {
  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState('todos');

  const allProducts = [
    {
      id: 1,
      name: 'Sacola Alça Camiseta',
      image: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663342128098/rUxBgGYTxmhlwnvM.png',
      description: 'Impressão total, alta durabilidade. Ideal para varejo, farmácias e lojas em geral.',
      specs: 'Múltiplas cores disponíveis',
      category: 'com-alca'
    },
    {
      id: 7,
      name: 'Sacolas Eco-Friendly',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663342128098/B2veFPSiHEvq44mRKQSfVA/sacola-eco-friendly-pt-YM9pnWtbpwAgi2XfPgidaY.webp',
      description: 'Sacolas biodegradáveis e sustentáveis. Material 100% reciclável para marcas conscientes.',
      specs: 'Biodegradável e reciclável',
      category: 'eco-friendly'
    }
  ];

  const filters = [
    { id: 'todos', label: 'Todos os Produtos' },
    { id: 'com-alca', label: 'Com Alça' },
    { id: 'eco-friendly', label: 'Eco-Friendly' }
  ];

  const products = selectedFilter === 'todos' 
    ? allProducts 
    : allProducts.filter(p => p.category === selectedFilter);

  const cubeImages = [
    'https://d2xsxph8kpxj0f.cloudfront.net/310519663342128098/B2veFPSiHEvq44mRKQSfVA/cube-sacolas-1-X2QouVq7gCQ8sxgv8ZtkVX.webp',
    'https://d2xsxph8kpxj0f.cloudfront.net/310519663342128098/B2veFPSiHEvq44mRKQSfVA/cube-sacolas-2-X7zHV4ADZAqhzDheyQnDwG.webp',
    'https://d2xsxph8kpxj0f.cloudfront.net/310519663342128098/B2veFPSiHEvq44mRKQSfVA/cube-sacolas-3-5f98cgKpTBZ2SYLHxivp7n.webp',
    'https://d2xsxph8kpxj0f.cloudfront.net/310519663342128098/B2veFPSiHEvq44mRKQSfVA/cube-sacolas-4-CBHud2Dotsr4GqvPFX58d8.webp',
    'https://d2xsxph8kpxj0f.cloudfront.net/310519663342128098/B2veFPSiHEvq44mRKQSfVA/cube-sacolas-5-isan9jKb4YDidRuoEVaevX.webp',
    'https://d2xsxph8kpxj0f.cloudfront.net/310519663342128098/B2veFPSiHEvq44mRKQSfVA/cube-sacolas-6-f8ffZAD9U9jtBj8hRn2XiA.webp'
  ];

  const tamanhosSacolas = [
    { 
      tamanho: '25x35', 
      imagem: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663342128098/NSJgpuDIDZHrZceC.png', 
      descricao: 'Pequena - Ideal para pequenos produtos',
      capacidade: '3.5L',
      peso: '50g',
      material: 'PEBD Cristal',
      espessura: '0.08mm'
    },
    { 
      tamanho: '25x40', 
      imagem: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663342128098/EtoSACYqwYalOBvG.png', 
      descricao: 'Pequena-Média - Versátil e prática',
      capacidade: '4.5L',
      peso: '60g',
      material: 'PEBD Cristal',
      espessura: '0.08mm'
    },
    { 
      tamanho: '30x45', 
      imagem: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663342128098/GNfiqOpeoBrwhYJL.png', 
      descricao: 'Média - Mais popular e funcional',
      capacidade: '6.0L',
      peso: '75g',
      material: 'PEBD Cristal',
      espessura: '0.10mm'
    },
    { 
      tamanho: '35x45', 
      imagem: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663342128098/rTuPYVcxTNdkmwrW.png', 
      descricao: 'Média-Grande - Maior capacidade',
      capacidade: '7.5L',
      peso: '90g',
      material: 'PEBD Cristal',
      espessura: '0.10mm'
    },
    { 
      tamanho: '40x50', 
      imagem: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663342128098/TerLjFOjUkxcWiyu.png', 
      descricao: 'Grande - Para produtos volumosos',
      capacidade: '10.0L',
      peso: '110g',
      material: 'PEBD Cristal',
      espessura: '0.12mm'
    },
    { 
      tamanho: '45x55', 
      imagem: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663342128098/OMpUtlGCbIzYGkll.png', 
      descricao: 'Extra Grande - Máxima capacidade',
      capacidade: '12.5L',
      peso: '135g',
      material: 'PEBD Cristal',
      espessura: '0.12mm'
    },
    { 
      tamanho: '50x60', 
      imagem: 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663342128098/RvSsHzbmqnwbAfla.png', 
      descricao: 'Jumbo - Para grandes volumes',
      capacidade: '15.0L',
      peso: '160g',
      material: 'PEBD Cristal',
      espessura: '0.12mm'
    }
  ];

  const nextProduct = () => {
    setCurrentProductIndex((prev) => (prev + 1) % products.length);
  };

  const prevProduct = () => {
    setCurrentProductIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  useEffect(() => {
    setCurrentProductIndex(0);
  }, [selectedFilter]);

  useEffect(() => {
    const script = document.createElement('script');
    script.textContent = `
      document.addEventListener('DOMContentLoaded', function() {
        const cubeContainer = document.querySelector('.cube-container');
        if (cubeContainer) {
          cubeContainer.addEventListener('mouseenter', function() {
            cubeContainer.style.animationPlayState = 'paused';
          });
          cubeContainer.addEventListener('mouseleave', function() {
            cubeContainer.style.animationPlayState = 'running';
          });
        }
      });
    `;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/logo.png" 
              alt="Plastcustom Logo" 
              className="w-10 h-10 object-contain"
            />
            <h1 className="text-xl font-bold text-white">Plastcustom</h1>
          </div>
          <div className="text-sm text-cyan-400 font-medium">Embalagens Personalizadas</div>
        </div>
      </nav>

      {/* Hero Section with 3D Cube */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-radial from-cyan-500/10 via-transparent to-transparent opacity-50"></div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left: Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded-full">
                <span className="text-cyan-400 text-sm font-semibold">Inovação em Embalagens</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                Sua Marca em <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Cada Detalhe</span>
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed">
                Embalagens plásticas personalizadas que transformam o toque de qualquer produto em experiência de marca. Design exclusivo, produção industrial, entrega pontual.
              </p>
            </div>

            <div className="flex gap-4">
              <button className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105">
                Solicitar Cotação
              </button>
              <button className="px-8 py-3 border-2 border-cyan-500/50 text-cyan-400 font-bold rounded-lg hover:bg-cyan-500/10 transition-all duration-300">
                Ver Produtos
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-700">
              <div>
                <div className="text-2xl font-bold text-cyan-400">15+</div>
                <div className="text-sm text-slate-400">Anos de Mercado</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-cyan-400">500+</div>
                <div className="text-sm text-slate-400">Clientes Ativos</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-cyan-400">10M+</div>
                <div className="text-sm text-slate-400">Embalagens/Mês</div>
              </div>
            </div>
          </div>

          {/* Right: 3D Cube */}
          <div className="flex items-center justify-center h-96 lg:h-full">
            <style>{`
              @keyframes spin3d {
                from { transform: rotateX(-16deg) rotateY(0deg); }
                to { transform: rotateX(-16deg) rotateY(360deg); }
              }
              
              .cube-container {
                perspective: 1200px;
                width: 280px;
                height: 280px;
              }
              
              .cube {
                width: 100%;
                height: 100%;
                position: relative;
                transform-style: preserve-3d;
                animation: spin3d 12s linear infinite;
                animation-play-state: running;
              }
              
              .cube-face {
                position: absolute;
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                border: 2px solid rgba(34, 211, 238, 0.5);
                background: rgba(15, 23, 42, 0.8);
                backdrop-filter: blur(10px);
                overflow: hidden;
              }
              
              .cube-face img {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }
              
              .cube-face:nth-child(1) { transform: translateZ(140px); }
              .cube-face:nth-child(2) { transform: rotateY(180deg) translateZ(140px); }
              .cube-face:nth-child(3) { transform: rotateY(90deg) translateZ(140px); }
              .cube-face:nth-child(4) { transform: rotateY(-90deg) translateZ(140px); }
              .cube-face:nth-child(5) { transform: rotateX(90deg) translateZ(140px); }
              .cube-face:nth-child(6) { transform: rotateX(-90deg) translateZ(140px); }
            `}</style>
            
            <div className="cube-container">
              <div className="cube">
                {cubeImages.map((img, idx) => (
                  <div key={idx} className="cube-face">
                    <img src={img} alt={`Produto ${idx + 1}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Gallery Section */}
      <section className="py-20 px-6 bg-slate-900/50 border-t border-slate-700">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Linha de Produtos</h2>
            <p className="text-slate-400 text-lg">Cada formato, um propósito. Conheça nossas soluções em embalagens.</p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
                  selectedFilter === filter.id
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/50'
                    : 'bg-slate-800 text-slate-300 border border-slate-700 hover:border-cyan-500/50 hover:text-cyan-400'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Product Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Left Arrow */}
            <div className="flex justify-center lg:justify-end">
              <button
                onClick={prevProduct}
                className="p-3 bg-cyan-500/20 border border-cyan-500/50 rounded-full hover:bg-cyan-500/30 transition-all duration-300 transform hover:scale-110"
              >
                <ChevronLeft className="w-6 h-6 text-cyan-400" />
              </button>
            </div>

            {/* Center Product */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
              <div className="aspect-square bg-slate-950 flex items-center justify-center overflow-hidden">
                <img
                  src={products[currentProductIndex].image}
                  alt={products[currentProductIndex].name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold text-white">{products[currentProductIndex].name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{products[currentProductIndex].description}</p>
                <div className="pt-4 border-t border-slate-700">
                  <span className="text-cyan-400 text-sm font-semibold">{products[currentProductIndex].specs}</span>
                </div>
              </div>
            </div>

            {/* Right Arrow */}
            <div className="flex justify-center lg:justify-start">
              <button
                onClick={nextProduct}
                className="p-3 bg-cyan-500/20 border border-cyan-500/50 rounded-full hover:bg-cyan-500/30 transition-all duration-300 transform hover:scale-110"
              >
                <ChevronRight className="w-6 h-6 text-cyan-400" />
              </button>
            </div>
          </div>

          {/* Product Indicators */}
          <div className="flex justify-center gap-2 mt-12">
            {products.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentProductIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  idx === currentProductIndex
                    ? 'bg-cyan-400 w-8'
                    : 'bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="mt-20">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Galeria de {selectedFilter === 'todos' ? 'Todos os Produtos' : filters.find(f => f.id === selectedFilter)?.label}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 overflow-hidden hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 cursor-pointer"
                  onClick={() => setCurrentProductIndex(allProducts.indexOf(product))}
                >
                  <div className="aspect-square bg-slate-950 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-white text-sm mb-2 line-clamp-2">{product.name}</h4>
                    <p className="text-slate-400 text-xs line-clamp-2 mb-3">{product.description}</p>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-700">
                      <span className="text-cyan-400 text-xs font-semibold mt-2">{product.specs}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tamanhos Sacolas Vazadas Section */}
      <section className="py-20 px-6 bg-slate-900/30 border-t border-slate-700">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Sacola Alça Vazada - Guia de Tamanhos</h2>
            <p className="text-slate-400 text-lg">Visualize todos os tamanhos disponíveis em ordem crescente. Escolha o que melhor se adequa ao seu produto.</p>
          </div>

          {/* Tamanhos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {tamanhosSacolas.map((item, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 overflow-hidden hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <div className="aspect-square bg-slate-950 overflow-hidden flex items-center justify-center">
                  <img
                    src={item.imagem}
                    alt={`Tamanho ${item.tamanho}`}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="text-center mb-4">
                    <div className="text-2xl font-bold text-cyan-400">{item.tamanho} cm</div>
                    <p className="text-slate-400 text-xs mt-2">{item.descricao}</p>
                  </div>
                  
                  {/* Especificações Técnicas */}
                  <div className="space-y-2 text-xs border-t border-slate-700 pt-3">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Capacidade:</span>
                      <span className="text-cyan-300 font-semibold">{item.capacidade}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Peso:</span>
                      <span className="text-cyan-300 font-semibold">{item.peso}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Material:</span>
                      <span className="text-cyan-300 font-semibold">{item.material}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Espessura:</span>
                      <span className="text-cyan-300 font-semibold">{item.espessura}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Informações adicionais */}
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-xl p-8 text-center">
            <h3 className="text-xl font-bold text-white mb-4">Não sabe qual tamanho escolher?</h3>
            <p className="text-slate-300 mb-6">Nossos especialistas estão prontos para ajudar você a encontrar o tamanho perfeito para sua necessidade.</p>
            <button className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105">
              Falar com Especialista
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Fábrica Própria',
                description: 'Linha industrial de alto volume com tecnologia de ponta',
                icon: '🏭'
              },
              {
                title: 'Design Criativo',
                description: 'Time dedicado + mockups antes de produzir',
                icon: '🎨'
              },
              {
                title: 'Sustentável',
                description: 'Materiais reciclados e biodegradáveis',
                icon: '🌱'
              }
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-t border-slate-700">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold text-white">Pronto para Elevar Sua Marca?</h2>
          <p className="text-lg text-slate-300">
            Entre em contato conosco e descubra como nossas embalagens personalizadas podem transformar a experiência do seu cliente.
          </p>
          <button className="px-10 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105 text-lg">
            Solicitar Cotação Agora
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-700 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-slate-400 text-sm">© 2026 Plastcustom. Todos os direitos reservados.</div>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-cyan-400 transition-colors">Sobre</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Produtos</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
