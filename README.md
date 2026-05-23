# ChamGPT 🏐🦅

> L'IA de Monaco. Beach volley. Bâton bâton faucon™

## Installation locale

```bash
npm install
```

Crée un fichier `.env.local` à la racine :

```
GEMINI_API_KEY=ta_clé_gemini_ici
```

Lance en dev :

```bash
npm run dev
```

Ouvre http://localhost:3000 🎉

---

## Déploiement sur Vercel

### 1. Push sur GitHub

```bash
git init
git add .
git commit -m "✨ ChamGPT initial"
git remote add origin https://github.com/TON_USERNAME/chamgpt.git
git push -u origin main
```

### 2. Importe sur Vercel

- Va sur https://vercel.com/new
- Sélectionne ton repo GitHub `chamgpt`
- Clique **Deploy** (Vercel détecte Next.js automatiquement)

### 3. Ajoute la clé API

Dans le dashboard Vercel de ton projet :
**Settings → Environment Variables**

| Name | Value |
|------|-------|
| `GEMINI_API_KEY` | `ta_clé_gemini` |

### 4. Redéploie

```bash
vercel --prod
```

Ou simplement `git push` — Vercel redéploie automatiquement à chaque push.

---

## Stack

- **Next.js 15** (App Router)
- **Gemini 2.0 Flash** (gratuit, 1500 req/jour)
- **Vercel Hobby** (gratuit)
- **Coût total : 0€** 🎰
