# Riccardo’s World

**Fase completata — Ottimizzazione Lighthouse**

- Report originale desktop: Performance 68, TBT 820 ms. Baseline ripetuta prima delle modifiche sulla build di produzione: 70, TBT 800 ms.
- Apertura con un fotogramma WebP dello studio per tema e formato. Il 3D parte con scroll, puntatore, tocco o tastiera, oppure subito da un link a un capitolo.
- Topologia condivisa dei blocchi, capitoli costruiti in prossimità della camera, un solo contesto WebGL e icone Skills in HTML con atlante statico.
- File principali: World.tsx, Scene.tsx, blocks.ts, globals.css, SkillLogo.tsx, public/studio. Decisioni e manutenzione in DESIGN.md.
- Build di produzione e TypeScript superati. Lighthouse CLI 13.9.1 locale: due prove desktop e due mobile, tutte con 100 in Performance, Accessibilità, Best Practices e SEO.
- Desktop: TBT 0 ms, LCP 0,2 s. Mobile: TBT 70–80 ms, LCP 0,8 s. CLS 0 in tutte le prove. Ultimi report HTML in qa/lighthouse/.
- Verificati titolo stabile all’avvio, passaggio al canvas, cambio tema e scroll a Projects, Contact e ritorno in tre viewport. Verificati ingresso diretto a Experience, fallback per perdita WebGL, movimento ridotto e contenuti con JavaScript disattivato.
- Confronto numerico di un blocco e un cilindro ruotati e traslati: scarto massimo da Three.js inferiore a 0,000001 per posizioni e normali.
- Nessun deploy. Prossimo riscontro: fluidità del primo scroll su telefono fisico, in particolare Safari iOS.
