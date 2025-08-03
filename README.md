
# Mini Design System React + TypeScript

Questo progetto è un esempio di design system semplice, pensato per imparare a creare, organizzare e visualizzare componenti riutilizzabili con React, TypeScript, Vite e Storybook.

## Struttura delle cartelle

```
src/
  components/
    Button/
      Button.tsx
      Button.module.css
      Button.stories.tsx
    Input/
      Input.tsx
      Input.module.css
      Input.stories.tsx
    Typography/
      Typography.tsx
      Typography.module.css
      Typography.stories.tsx
    Theme/
      ThemeProvider.tsx
      useTheme.ts
  style/
    Tokens.ts
```

## Come creare un nuovo componente (esempio pratico)

1. **Crea una cartella** in `src/components` con il nome del componente (es: `Button`).
2. **Crea i file base**:
   - `Button.tsx`: il componente React
   - `Button.module.css`: gli stili CSS (CSS Modules)
   - `Button.stories.tsx`: le storie per Storybook
3. **Scrivi il componente** in modo semplice e commentato, usando le props per renderlo riutilizzabile.
4. **Aggiungi le storie** per vedere e testare il componente in Storybook.
5. **Usa i token** da `style/Tokens.ts` per colori, spaziature, ecc.
6. **Importa e usa i CSS module** per evitare conflitti di classi.
7. **Commenta il codice** per renderlo chiaro e didattico.
8. **Visualizza il componente** lanciando Storybook con `npm run storybook`.

## Esempio: Button

- Componente riutilizzabile per azioni principali e secondarie.
- Props: `label`, `onClick`, `variant`.
- Stili separati per primary/secondary.
- Storie per vedere le varianti in Storybook.

### UX/UI
- Il bottone deve essere ben visibile, con contrasto elevato.
- Usa padding e border-radius per un aspetto moderno.
- Il testo deve essere chiaro e leggibile.
- Usa i colori dal design system per coerenza.

## Esempio: Input

- Componente controllato per inserimento testo.
- Props: `value`, `onChange`, `placeholder`.
- Stile semplice, bordo arrotondato, padding.
- Storia con stato locale per vedere il valore che cambia.

### UX/UI
- L’input deve essere facilmente cliccabile.
- Il bordo deve essere visibile ma non invadente.
- Il placeholder aiuta l’utente a capire cosa inserire.

## Esempio: Typography

- Componente per gestire titoli, sottotitoli e testo.
- Props: `children`, `variant` (title, subtitle, body).
- Stili CSS per ogni variante, font coerente.
- Storie per vedere tutte le varianti.

### UX/UI
- Usa sempre lo stesso font per coerenza visiva.
- I titoli devono essere più grandi e in grassetto.
- Il colore del testo deve essere leggibile su tutti gli sfondi.

## Token di stile

Tutti i colori e le spaziature sono definiti in `src/style/Tokens.ts` per garantire coerenza e facilità di modifica.

## ThemeProvider (opzionale)

Se vuoi gestire temi dinamici (es: dark mode), puoi usare il ThemeProvider e l’hook `useTheme` per accedere ai colori da qualsiasi componente.

## Passi da ripetere per ogni nuovo componente

1. Crea la cartella e i file base.
2. Definisci le props e scrivi il componente React.
3. Crea il file CSS module e collega le classi.
4. Scrivi le storie per Storybook.
5. Usa i token per colori/spaziature.
6. Commenta tutto il codice.
7. Visualizza e testa il componente in Storybook.

## Best practice UX/UI per un design system

- Mantieni i componenti semplici, riutilizzabili e ben separati.
- Usa sempre i token per colori, font e spaziature.
- Scrivi storie per ogni variante e stato del componente.
- Commenta il codice per aiutare te stesso e gli altri.
- Pensa sempre all’accessibilità: contrasto, focus, label chiari.
- Aggiorna la documentazione ogni volta che aggiungi un nuovo componente.

---

Questo design system è pensato per essere una base didattica, facile da estendere e modificare. Segui questi passi ogni volta e avrai una libreria di componenti solida, coerente e pronta per qualsiasi progetto!
