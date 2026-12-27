# Riccardo’s World · Il sentiero delle maioliche

Proposta di fase A per riccardonuzzone.dev, in attesa di approvazione.

Un piccolo borgo di sviluppatori su terrazze di pietra chiara affacciate sul mare. Dalla soglia dello studio parte una fila di maioliche blu. Ogni piastrella porta una parentesi angolare in rilievo. Le coppie di parentesi incorniciano il cambiamento di pavimentazione a ogni tappa, fino alla balaustra del belvedere. Il motivo collega il mestiere di Riccardo al paesaggio e rende visibile il percorso anche a ritroso.

## Prima impressione

Su desktop il 40% sinistro resta color calce, con il nome su due righe, ruolo, una frase e link sottolineati a esperienza e contatto. A destra, una grande finestra ad arco lascia vedere il monitor e una scrivania di legno. L’avatar è già visibile sulla soglia, con ciuffo scolpito, overshirt blu e borsa color cotto. Una persiana aperta proietta la sua ombra sui gradini. Il sentiero curva verso il primo ulivo lasciando libero il testo.

> **Riccardo Nuzzone**  
> Senior Front-End Developer  
> I build front ends with Angular and React for banking and public services.

Bozza inglese basata su Finwave e ACME. Carattere umanista dalle forme morbide, preferenza per Trebuchet MS con fallback sans-serif. Nome in grassetto 44–80 px, ruolo 22–26 px, corpo 17–19 px entro 52 caratteri per riga. Su mobile nome e introduzione occupano il cielo sopra lo studio, mentre il percorso resta visibile fino al link per le competenze.

| Colore | Uso |
| --- | --- |
| Calce #FFF6E5 | Fondo continuo e intonaco |
| Inchiostro #19343A | Testi, infissi e dettagli |
| Blu maiolica #215D82 | Link, focus su calce, avatar e segnavia |
| Cotto #D67852 | Tegole, vasi e borsa |
| Salvia #92B47A | Erba e chiome a grappoli |
| Acqua #A3D9D3 | Mare e riflessi |

Volumi voxel smussati, materiali opachi, luce mattutina da sinistra e ombre morbide alla base degli oggetti. La silhouette dell’avatar si legge sempre contro pietra chiara.

## Percorso e regia

Camera ortografica a tre quarti, azimut iniziale 45°, elevazione 32°. Un solo percorso continuo. Posizione, punto di mira e zoom interpolati tra inquadrature definite a mano, senza rotazioni automatiche. Ogni titolo HTML segna una tappa raggiungibile da tastiera o URL.

| Tappa | Azione e inquadratura |
| --- | --- |
| Introduzione | Dalla soglia l’avatar scende due gradini e aggira l’ulivo. La camera trasla in diagonale e allarga il campo fino al primo arco. |
| Competenze | Oltre l’arco, due botteghe espongono piccoli computer e campioni di interfacce. La camera segue il portico. Il testo collega Angular a Finwave, React ad ACME, Next.js e TypeScript a Toelo. |
| Esperienza | Il sentiero sale su muretti a secco e supera un ponte. La vista si alza per mostrare i tornanti. Ruoli e date restano nella cronologia HTML. |
| Progetti | Il ponte porta a un laboratorio aperto. La camera si avvicina al banco con schermi e una zampa in ceramica per Toelo. I link ai progetti sono nel testo. |
| Contatti | Il percorso termina alla balaustra. La camera arretra, rivelando mare e tetto dello studio in lontananza. CV, email e profili verificati sono accessibili anche dalla navigazione. |

## Moduli proposti

- **content / PortfolioSections** — dati tipizzati e HTML semantico renderizzato dal server in Next.js App Router. Ancore native, focus visibile e contenuto completo anche senza JavaScript.
- **WorldCanvas** — unico canvas WebGL persistente, Three.js e React Three Fiber caricati dinamicamente lato client. Con movimento ridotto, WebGL assente o contesto perso, mantenere il testo ed eliminare lo spazio dedicato al movimento.
- **Vista panoramica** — il canvas copre l’intera viewport. Su desktop il frustum si estende a sinistra conservando scala e inquadratura del 62% destro. Su mobile la camera lascia aperta un’area per il testo introduttivo e inquadra i luoghi sopra e attorno alle superfici di lettura, che scorrono con la pagina.
- **Projects** — su desktop la scheda attiva segue la postazione più vicina e i pulsanti usano le stesse distanze per lo scroll nativo. Su mobile la camera raggiunge ogni postazione quando il titolo corrispondente attraversa la posizione iniziale del titolo di sezione. L’elenco completo resta visibile anche senza WebGL.
- **ScrollPath / CameraRig** — misurare le sezioni al caricamento e al ridimensionamento. Dallo scroll nativo ricavare una distanza assoluta sul percorso, condivisa da avatar e camera. Aggiornare i ref in `useFrame`. Velocità e verso guidano il passo, a riposo solo un respiro lieve.
- **WorldLayout / Studio / Avatar** — geometrie procedurali TypeScript, composizione deterministica, materiali condivisi e istanze per elementi ripetuti. Limitare DPR e ombre, sospendere il rendering fuori vista.

## Prima porzione proposta per la fase B

1. Individuare o predisporre la base Next.js con TypeScript e Tailwind. Verificare manifest e lockfile prima di scegliere versioni compatibili per il 3D.
2. Preparare l’introduzione HTML e il fallback. Mostrare solo link verificati con destinazione disponibile.
3. Costruire studio, avatar, gradini, ulivo e sentiero. A 0% inquadrare la soglia, a 50% la curva, a 100% fermarsi sotto l’arco con un accenno del portico. Le botteghe restano fuori ambito.
4. Verificare su desktop e mobile i tre punti e il ritorno alle stesse pose, leggibilità, tastiera e fallback. Massimo due rifiniture visive mirate.

## Dati da confermare

Fonte locale `references/portfolio-content.json`. Confermare la permanenza in Finwave da gennaio 2025 (`TODAY`), la sovrapposizione Reason/Modis da aprile a settembre 2019 e la dicitura Lutech/Finwave. La descrizione di PEF 3.0 usa il presente per un ruolo concluso a dicembre 2024.

Mancano CV aggiornato, email pubblica e URL ufficiali GitHub e LinkedIn. Confermare contributo personale e selezione di Toelo, Covid-19 dashboard e Mensa ADISU Bari. Verificare i tre link prima di pubblicarli.

## Aggiornare i contenuti

Modifica `references/portfolio-content.json`. Il server locale ricarica il contenuto in sviluppo. Una versione pubblicata richiede una nuova build.

| Campo | Come usarlo |
|---|---|
| `profile` | Nome, presentazione, contatti e link. |
| `skills` | Aggiungi o rimuovi voci con `name` e `description`. `featuredOrder` ordina le prime voci della griglia. Tutte le skill e le descrizioni sono subito visibili. Il bancone segue l'ordine della lista. Griglia e bancone usano gli stessi loghi e le voci sconosciute hanno un'abbreviazione. |
| `experiences` | Inserisci le voci dal ruolo più recente al più remoto. Usa date `MM/YYYY` e `TODAY` per un ruolo in corso. Le prime tre entrano in Work experience, le altre in Earlier roles. `projects`, `technologies` e `location` popolano i dettagli. Assegna `trailSlot` da 1 a 6 per usare un cartello del sentiero. |
| `projects` | Usa `name`, `description`, un eventuale `link` e `technologies`. `summary` mostra un'anteprima con descrizione completa espandibile. Assegna `labSlot` da 1 a 4 per inserire il progetto nel tour. Gli altri progetti compaiono nell'elenco. `showLink: false` nasconde il link. |

Assegna ogni slot a una sola voce. `signLabel` consente di abbreviare il nome sul cartello 3D. Postazioni e modelli esistenti sono associati agli slot. I campi storici `icon` e `image` restano nel JSON come riferimenti agli asset.

## Modalità giorno e notte

- Il controllo `Theme` usa le icone monitor, sole e luna per scegliere tra sistema, giorno e notte. Il monitor segue `prefers-color-scheme` anche a pagina aperta. La scelta manuale è locale al browser e viene applicata all’HTML prima del primo rendering visibile.
- Le variabili CSS applicano la palette anche al portfolio HTML in assenza della scena. `ThemeProvider` comunica il tema effettivo alla scena senza ricreare il canvas.
- Il sole e la luna sono forme procedurali ancorate al cielo dopo il calcolo dell’inquadratura ortografica. I sei lampioni lungo il percorso illuminano la pietra di notte con sorgenti locali senza ombre aggiuntive.

## Skills su mobile

Il catalogo HTML e il pontile usano lo stesso ordinamento editoriale. Lo scroll nativo della sezione determina una posizione continua lungo la curva del pontile e la competenza attiva più vicina. Camera e avatar seguono la posizione continua, mentre descrizione e luce usano la stessa tappa. Il layout immersivo si attiva solo quando la scena è pronta e il layout è mobile.

## Esperienze, progetti e contatti su mobile

Dopo Skills, le posizioni dei titoli HTML lungo la pagina determinano le tappe sulla curva 3D esistente. Sul telefono verticale una linea proietta il cartello, la postazione o la cassetta delle lettere nel margine del testo attivo. I dettagli restano nel flusso di lettura e il ridimensionamento del contenuto aggiorna le tappe. In orizzontale il mondo occupa il lato destro.

## Avvio della scena

La prima vista usa un fotogramma WebP dello studio procedurale, scelto in base al tema e alle proporzioni dello schermo. Rigenerare le sei immagini in `public/studio` dalla scena, con il testo nascosto, quando cambiano studio, luci o inquadratura iniziale. Il canvas si avvia al primo movimento del puntatore, tocco, tasto o scroll. Un frammento URL o uno scroll ripristinato lo avvia subito. Il movimento ridotto mantiene la lettura HTML.

Le mesh arrotondate condividono la topologia indicizzata. I capitoli distanti vengono costruiti in anticipo rispetto al bordo destro della camera e restano disponibili per il percorso inverso. Il catalogo HTML usa le icone in `public/skill-icons.webp` nello stesso ordine dei fotogrammi dichiarati in `SkillLogo.tsx`.
