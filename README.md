# Pagamenti

Programma per Windows che tiene traccia dei pagamenti inseriti a mano e li divide nelle categorie create da te.

- Uscite ed entrate, con totali e barre per categoria mese per mese
- Categorie con parole chiave: "Netflix" finisce da solo in Abbonamenti
- Correzione a mano, con l'opzione per ricordare la scelta
- Ricerca, filtri, modifica, eliminazione con annulla, esportazione CSV

## Dove stanno i dati

In `%AppData%\Pagamenti\dati.json`, solo sul tuo PC. La versione precedente è in `dati.json.bak`. Nessun dato finisce in questo repository.

## Compilare

Serve Go 1.24 o successivo:

    go build -trimpath -ldflags "-s -w -H windowsgui" -o Pagamenti.exe .

La finestra usa Microsoft Edge, già incluso in Windows (in alternativa Chrome).
