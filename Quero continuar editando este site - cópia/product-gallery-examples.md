# Product Gallery Implementation Examples

## Complete Gallery Component with Filters

```jsx
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductGallery() {
  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState('todos');

  const allProducts = [
    {
      id: 1,
      name: 'Sacola Alça Camiseta',
      image: '/manus-storage/alca-1_hash.png',
      description: 'Sacola com alça camiseta, capacidade 3-5kg, ideal para varejo.',
      specs: 'Alça Camiseta | Impressão Total | Durabilidade Alta',
      category: 'com-alca'
    },
    {
      id: 2,
      name: 'Saco PP com Aba Adesiva',
      image: '/manus-storage/saquinho-1_hash.png',
      description: 'Saco PP com aba adesiva para produtos pequenos.',
      specs: 'Aba Adesiva | Fechamento Seguro | Transparente',
      category: 'sem-alca'
    },
    {
      id: 3,
      name: 'Sacolas Eco-Friendly',
      image: '/manus-storage/eco-1_hash.png',
      description: 'Sacolas biodegradáveis 100% recicláveis.',
      specs: 'Biodegradável | Reciclável | Sustentável',
      category: 'eco-friendly'
    }
  ];

  const filters = [
    { id: 'todos', label: 'Todos os Produtos' },
    { id: 'com-alca', label: 'Alça Camiseta' },
    { id: 'sem-alca', label: 'Sem Alça' },
    { id: 'eco-friendly', label: 'Eco-Friendly' }
  ];

  const products = selectedFilter === 'todos' 
    ? allProducts 
    : allProducts.filter(p => p.category === selectedFilter);

  const currentProduct = products[currentProductIndex];

  const handlePrevious = () => {
    setCurrentProductIndex((prev) => 
      prev === 0 ? products.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentProductIndex((prev) => 
      prev === products.length - 1 ? 0 : prev + 1
    );
  };

  const handleFilterChange = (filterId) => {
    setSelectedFilter(filterId);
    setCurrentProductIndex(0);
  };

  return (
    <section className="py-20 bg-slate-950">
      <div className="container">
        {/* Filter Buttons */}
        <div className="flex gap-4 mb-12 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => handleFilterChange(filter.id)}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                selectedFilter === filter.id
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-slate-800 text-cyan-400 hover:bg-slate-700'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="flex items-center justify-center">
              <img
                src={currentProduct.image}
                alt={currentProduct.name}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>

            {/* Product Info */}
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                {currentProduct.name}
              </h3>
              <p className="text-gray-300 mb-6 text-lg">
                {currentProduct.description}
              </p>
              <div className="bg-slate-800 p-4 rounded-lg mb-8">
                <p className="text-cyan-400 font-semibold">
                  {currentProduct.specs}
                </p>
              </div>

              {/* Navigation */}
              <div className="flex gap-4">
                <button
                  onClick={handlePrevious}
                  className="p-3 bg-cyan-500 text-slate-950 rounded-lg hover:bg-cyan-600 transition"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={handleNext}
                  className="p-3 bg-cyan-500 text-slate-950 rounded-lg hover:bg-cyan-600 transition"
                >
                  <ChevronRight size={24} />
                </button>
              </div>

              {/* Counter */}
              <p className="text-gray-400 mt-4">
                {currentProductIndex + 1} de {products.length}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-400">Nenhum produto encontrado.</p>
        )}
      </div>
    </section>
  );
}
```

## FAQ Component with Expandable Questions

```jsx
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const faqs = [
    {
      id: 0,
      question: 'Qual o prazo de entrega?',
      answer: 'O prazo de entrega é de 30 a 40 dias, contados a partir da aprovação do design.'
    },
    {
      id: 1,
      question: 'Qual a quantidade mínima do pedido?',
      answer: 'A quantidade mínima é de 150kg de material.'
    },
    {
      id: 2,
      question: 'Quais materiais vocês oferecem?',
      answer: 'Oferecemos Material Virgem alta densidade, virgem baixa densidade, e reciclado (branco, transparente ou cores definidas pelo cliente).'
    },
    {
      id: 3,
      question: 'Como funciona o processo de design?',
      answer: 'Você nos envia sua ideia ou arquivo. Nosso time cria o layout para sua aprovação. Após aprovação, iniciamos a produção.'
    }
  ];

  return (
    <section className="py-20 bg-slate-900">
      <div className="container max-w-2xl">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Perguntas Frequentes
        </h2>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-slate-800 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-700 transition"
              >
                <span className="text-lg font-semibold text-white text-left">
                  {faq.question}
                </span>
                <ChevronDown
                  size={24}
                  className={`text-cyan-400 transition-transform ${
                    expandedFaq === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedFaq === faq.id && (
                <div className="px-6 py-4 bg-slate-750 border-t border-slate-700">
                  <p className="text-gray-300">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

## WhatsApp CTA Button

```jsx
import { MessageCircle } from 'lucide-react';

export default function WhatsAppCTA() {
  const phoneNumber = '5541985019068'; // Replace with your number
  const message = 'Olá! Gostaria de solicitar um orçamento para sacolas personalizadas.';
  
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 text-slate-950 font-bold rounded-lg hover:bg-cyan-600 transition"
    >
      <MessageCircle size={20} />
      Orçamento Grátis
    </a>
  );
}
```

## Testimonials Section

```jsx
import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'João Silva',
      company: 'Loja de Moda',
      text: 'Excelente qualidade e atendimento. As sacolas personalizadas elevaram a experiência do cliente.',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      id: 2,
      name: 'Maria Santos',
      company: 'Farmácia Central',
      text: 'Superou nossas expectativas! Entrega no prazo e produto impecável.',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      id: 3,
      name: 'Carlos Oliveira',
      company: 'E-commerce Tech',
      text: 'Melhor custo-benefício do mercado. Recomendo para todos os negócios.',
      rating: 5,
      avatar: '👨‍💻'
    }
  ];

  return (
    <section className="py-20 bg-slate-950">
      <div className="container">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          O Que Nossos Clientes Dizem
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-slate-800 p-6 rounded-lg"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-cyan-400 text-sm">{testimonial.company}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-cyan-400 text-cyan-400" />
                ))}
              </div>

              <p className="text-gray-300">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

## Portfolio Section

```jsx
export default function Portfolio() {
  const portfolioItems = [
    {
      title: 'Varejo de Moda',
      description: 'Sacolas personalizadas para loja de roupas premium',
      icon: '👗'
    },
    {
      title: 'E-commerce',
      description: 'Embalagens customizadas para entrega de produtos',
      icon: '📦'
    },
    {
      title: 'Farmácia',
      description: 'Sacolas eco-friendly para medicamentos',
      icon: '💊'
    },
    {
      title: 'Alimentos',
      description: 'Embalagens para produtos alimentícios',
      icon: '🍕'
    },
    {
      title: 'Eventos',
      description: 'Sacolas personalizadas para eventos corporativos',
      icon: '🎉'
    },
    {
      title: 'Presentes',
      description: 'Embalagens premium para gift boxes',
      icon: '🎁'
    }
  ];

  return (
    <section className="py-20 bg-slate-900">
      <div className="container">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Aplicações Práticas
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800 p-8 rounded-lg text-center hover:bg-slate-700 transition"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```
