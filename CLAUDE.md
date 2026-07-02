# SetteStudios - Guia do Projeto

## Stack Tecnológico

### Core
- **Next.js 16.2.10** - Framework React com App Router
- **React 19.2.4** - Biblioteca UI
- **TypeScript 5** - Tipagem estática
- **Tailwind CSS v4** - Estilização utility-first

### Animações & Interações
- **Framer Motion 12.42.2** - Animações de UI e transições
  - Uso: AnimatePresence, motion components, whileInView
  - Padrão: Animações de entrada com stagger, hover effects
- **GSAP 3.15.0** - Animações avançadas e ScrollTrigger
  - Uso: Animações complexas, scroll-based animations
  - Padrão: gsap.context() para cleanup automático
- **Lenis 1.3.25** - Smooth scroll suave
  - Configuração: duration 1.8s, easing customizado

### UI & Ícones
- **Lucide React 1.23.0** - Ícones modernos e consistentes

## Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx          # Layout raiz com providers
│   ├── page.tsx            # Página inicial
│   ├── globals.css         # Estilos globais e tema
│   └── favicon.ico
├── components/
│   ├── HeroSection.tsx     # Seção principal com animações
│   ├── SelectedWorkSection.tsx  # Portfólio
│   ├── WhatIBuildSection.tsx    # Serviços
│   ├── DesignProcessSection.tsx # Processo
│   ├── WhySetteStudiosSection.tsx # Diferenciais
│   ├── DemoGallerySection.tsx   # Galeria
│   ├── FinalCTASection.tsx      # Call to action
│   ├── Navbar.tsx               # Navegação
│   ├── Footer.tsx               # Rodapé
│   ├── LenisProvider.tsx        # Smooth scroll
│   ├── MouseFollower.tsx        # Cursor customizado
│   ├── ScrollProgress.tsx       # Barra de progresso
│   └── MagneticButton.tsx       # Botão com efeito magnético
├── data/                   # Dados estáticos (preparado para uso)
└── lib/                    # Utilitários e helpers (preparado para uso)
```

## Padrões e Convenções

### 1. Animações com GSAP

**Padrão de uso:**
```typescript
useEffect(() => {
  const ctx = gsap.context(() => {
    // Animações aqui
    gsap.fromTo(".element", 
      { y: 60, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".element",
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, sectionRef);
  
  return () => ctx.revert(); // Cleanup automático
}, []);
```

**Regras:**
- Sempre usar `gsap.context()` para escopo
- Sempre fazer cleanup com `ctx.revert()`
- Usar `scrollTrigger` para animações baseadas em scroll
- Padrão de easing: `power4.out` para entradas, `power3.out` para saídas

### 2. Animações com Framer Motion

**Padrão de uso:**
```typescript
// Animações de entrada
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, delay: 0.1 }}
>
  {/* Conteúdo */}
</motion.div>

// Animações contínuas
<motion.div
  animate={{ y: [0, 6, 0] }}
  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
/>
```

**Regras:**
- Usar `whileInView` para animações on-scroll
- Usar `viewport={{ once: true }}` para não repetir
- Animações de hover com `whileHover`
- Transições com `transition` para controle de timing

### 3. Componentes Client-Side

**Regra:** Todos os componentes com animações ou interatividade devem ter `"use client"` na primeira linha.

```typescript
"use client";

import { useEffect, useRef } from "react";
// ...
```

### 4. Estrutura de Seções

**Padrão:**
```typescript
export default function SectionName() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  return (
    <section 
      id="section-id" 
      ref={sectionRef} 
      className="relative py-32 lg:py-48 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute ..." />
      
      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section content */}
      </div>
    </section>
  );
}
```

**Regras:**
- Sempre usar `id` para navegação
- Padding vertical: `py-32 lg:py-48`
- Container: `max-w-7xl mx-auto px-6 lg:px-12`
- Background effects com `blur` e opacidade baixa

### 5. Sistema de Cores

**Cores principais:**
- Background: `#120D06` (preto oliva)
- Texto: `#F4F4F2` (branco off)
- Texto muted: `#817C61` (cinza oliva)
- Accent primário: `#EBED7C` (amarelo)
- Accent secundário: `#CFD065` (verde oliva claro)
- Dark olive: `#353112`
- Olive: `#505715`
- Light olive: `#787E3B`

**Uso:**
```typescript
className="bg-[#120D06] text-[#F4F4F2]"
className="text-[#EBED7C]" // Para accents
className="text-[#817C61]" // Para texto secundário
```

### 6. Tipografia

**Fontes:**
- Sans: `Inter` (via next/font/google) - `font-sans`
- Display: `Playfair_Display` (via next/font/google) - `font-display`

**Hierarquia:**
- Títulos grandes: `text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display`
- Títulos médios: `text-4xl sm:text-5xl lg:text-6xl font-display`
- Subtítulos: `text-xl sm:text-2xl lg:text-3xl`
- Corpo: `text-sm lg:text-base`
- Labels: `text-xs uppercase tracking-[0.25em]`

### 7. Efeitos Visuais

**Glass morphism:**
```css
.glass {
  background: rgba(33, 29, 3, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(235, 237, 124, 0.06);
}
```

**Glow effects:**
```css
.glow-yellow {
  box-shadow: 0 0 60px rgba(235, 237, 124, 0.08),
               0 0 120px rgba(235, 237, 124, 0.04);
}
```

**Text gradient:**
```css
.text-gradient {
  background: linear-gradient(135deg, #EBED7C 0%, #CFD065 50%, #787E3B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### 8. Componentes Reutilizáveis

**MagneticButton:**
- Efeito de atração magnética no hover
- Usar para botões principais
- Wrapper em torno de links/buttons

**MouseFollower:**
- Cursor customizado com efeito de follow
- Apenas desktop (`hidden md:block`)
- Efeito de scale em elementos interativos

**ScrollProgress:**
- Barra de progresso no topo
- Gradiente de accent
- Z-index alto (9997)

### 9. Responsividade

**Breakpoints:**
- Mobile: padrão
- Tablet: `md:` (768px)
- Desktop: `lg:` (1024px)
- Large: `xl:` (1280px)

**Padrões:**
- Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Padding: `px-6 lg:px-12`
- Texto: `text-base lg:text-lg`
- Esconder mobile: `hidden lg:flex`
- Esconder desktop: `lg:hidden`

### 10. Performance

**Otimizações:**
- Next.js Image (quando usar imagens reais)
- Fontes com `display: "swap"`
- Animações com `will-change` implícito (GSAP/Framer)
- Lenis para smooth scroll otimizado
- ScrollTrigger com `toggleActions` para não rodar sempre

**Regras:**
- Não animar propriedades que causam reflow desnecessário
- Usar `transform` e `opacity` para animações
- Cleanup de event listeners no useEffect

## Configurações Importantes

### next.config.ts
```typescript
{
  // Configurações padrão do Next.js 16
  // Turbopack habilitado por padrão
}
```

### tsconfig.json
```json
{
  "paths": {
    "@/*": ["./src/*"]  // Path alias para imports
  }
}
```

### tailwind.config (via CSS)
```css
@theme inline {
  --color-primary-bg: #120D06;
  --color-secondary-bg: #211D03;
  --color-primary-text: #F4F4F2;
  --color-muted-text: #817C61;
  --color-primary-accent: #EBED7C;
  --color-secondary-accent: #CFD065;
  --font-sans: var(--font-inter);
  --font-display: var(--font-playfair);
}
```

## Comandos Úteis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build de produção
npm run start    # Servidor de produção
npm run lint     # Linter
```

## Boas Práticas

1. **Sempre usar "use client"** em componentes com animações
2. **Cleanup em useEffect** - Sempre reverter animações e event listeners
3. **IDs em seções** - Para navegação suave
4. **Z-index hierarchy:**
   - Cursor: 9999
   - ScrollProgress: 9997
   - Navbar: 9996
5. **Performance** - Usar `viewport={{ once: true }}` em animações
6. **Acessibilidade** - Sempre adicionar `aria-label` em botões
7. **SEO** - Metadata no layout.tsx com title, description, keywords

## Próximos Passos

- [ ] Adicionar mais seções conforme necessário
- [ ] Implementar formulário de contato
- [ ] Adicionar mais projetos na galeria
- [ ] Integrar com CMS para conteúdo dinâmico
- [ ] Adicionar testes (Jest, React Testing Library)
- [ ] Implementar analytics
- [ ] Adicionar suporte a i18n (múltiplos idiomas)

## Notas

- Projeto usa App Router (não Pages Router)
- Todas as páginas são estáticas por padrão
- Número WhatsApp atual: `5511999999999` (placeholder)
- Email: `hello@settestudios.com`
- Design system focado em estética premium e minimalista
- Paleta de cores baseada em tons de olive/amarelo