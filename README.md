# Pagamenti

App per tenere traccia dei pagamenti inseriti a mano, dividerli in categorie e registrare da sole le spese fisse. La stessa app gira su telefono e come programma per Windows.

- Totale animato, curva del mese, confronto con il mese scorso, ultimi 6 mesi, grafico per categoria
- Categorie con parole chiave, icona e colore
- Spese fisse: si registrano da sole ogni mese
- Impostazioni: 6 temi, scuro/chiaro/auto, animazioni, budget, valuta, importi nascosti, copie, CSV

## Dati

Su telefono restano nel browser, su PC in `%AppData%\Pagamenti\dati.json`. Non si sincronizzano, ma il file di copia è lo stesso e si importa da una parte all'altra. Nessun dato finisce in questo repository.

## Struttura

- `docs/`: l'app, pubblicata con GitHub Pages
- `*.go`: il programma per Windows, che apre la stessa app in una finestra

## Compilare (Go 1.24+)

    go build -trimpath -ldflags "-s -w -H windowsgui" -o Pagamenti.exe .
