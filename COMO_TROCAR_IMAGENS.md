# 📸 Como Trocar as Imagens do Portfólio

Este guia explica onde substituir as imagens placeholder pelas suas imagens reais.

## 🖼️ Foto de Perfil

**Localização:** `src/assets/profile-avatar.jpg`

**Onde aparece:** No topo da página inicial (Hero), antes do nome "Chelton Mahoze"

**Especificações recomendadas:**
- Formato: JPG ou PNG
- Tamanho: 400x400px (quadrado)
- Tipo: Foto de perfil profissional com fundo neutro ou transparente

**Como trocar:**
1. Substitua o arquivo `src/assets/profile-avatar.jpg` pela sua foto
2. Mantenha o mesmo nome ou atualize a importação em `src/components/Hero.tsx`

---

## 🎨 Logo

**Localização:** `src/assets/logo.jpg`

**Onde aparece:** No menu de navegação (topo da página), canto superior esquerdo

**Especificações recomendadas:**
- Formato: PNG (com transparência) ou JPG
- Tamanho: 200x200px (quadrado)
- Tipo: Logo ou marca pessoal

**Como trocar:**
1. Substitua o arquivo `src/assets/logo.jpg` pelo seu logo
2. Se usar PNG, renomeie para `logo.png` e atualize a importação em `src/components/Navigation.tsx`

---

## 💼 Fotos dos Projetos

**Localização:** `src/assets/`
- Projeto 1: `project-1.jpg`
- Projeto 2: `project-2.jpg`
- Projeto 3: `project-3.jpg`

**Onde aparecem:** Na seção "Featured Projects" (Projetos em Destaque)

**Especificações recomendadas:**
- Formato: JPG ou PNG
- Tamanho: 800x600px (proporção 4:3) ou 1200x800px para melhor qualidade
- Tipo: Screenshots ou mockups dos seus projetos reais

**Como trocar:**
1. Substitua os arquivos `project-1.jpg`, `project-2.jpg`, `project-3.jpg` pelas imagens dos seus projetos
2. Mantenha os mesmos nomes ou atualize as importações em `src/components/Projects.tsx`
3. Atualize também os textos dos projetos (título, descrição, tags, links) no mesmo arquivo

---

## 🔧 Dicas de Otimização

Para melhor performance:

1. **Comprima as imagens** antes de adicionar (use TinyPNG, Squoosh, etc.)
2. **Use WebP** quando possível para imagens menores
3. **Mantenha dimensões adequadas** - não use imagens muito grandes
4. **Foto de perfil**: máximo 500KB
5. **Logo**: máximo 100KB
6. **Projetos**: máximo 800KB cada

---

## 📝 Exemplo de Atualização de Projeto

Abra `src/components/Projects.tsx` e edite o array `projects`:

```typescript
const projects = [
  {
    id: 1,
    title: "Seu Projeto Real",
    description: "Descrição do seu projeto...",
    image: project1, // Importado no topo do arquivo
    tags: ["React", "TypeScript", "Suas", "Tags"],
    github: "https://github.com/seu-usuario/seu-repo",
    live: "https://seu-projeto.com",
  },
  // ... outros projetos
];
```
