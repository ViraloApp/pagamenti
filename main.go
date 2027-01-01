// Pagamenti: programma locale per registrare e classificare pagamenti.
// Un piccolo server, raggiungibile solo da questo computer, serve la finestra e salva i dati su file.
package main

import (
	"crypto/rand"
	"embed"
	"encoding/hex"
	"encoding/json"
	"errors"
	"io/fs"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"sync"
	"time"
)

//go:embed docs
var web embed.FS

type doc = map[string]any
type state map[string]map[string]doc

var (
	mu   sync.Mutex
	data = state{"pagamenti": {}, "categorie": {}, "fisse": {}, "tesoro": {}, "carte": {}, "impostazioni": {}}
	file string
)

func load() error {
	b, err := os.ReadFile(file)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	if err != nil {
		return err
	}
	s := state{}
	if err := json.Unmarshal(b, &s); err != nil {
		return err
	}
	for k := range data {
		if s[k] != nil {
			data[k] = s[k]
		}
	}
	return nil
}

// save scrive prima un file temporaneo, così un'interruzione non rovina i dati.
func save() error {
	b, err := json.MarshalIndent(data, "", " ")
	if err != nil {
		return err
	}
	tmp := file + ".tmp"
	f, err := os.Create(tmp)
	if err != nil {
		return err
	}
	_, err = f.Write(b)
	if e := f.Sync(); err == nil {
		err = e
	}
	if e := f.Close(); err == nil {
		err = e
	}
	if err != nil {
		return err
	}
	if old, e := os.ReadFile(file); e == nil {
		_ = os.WriteFile(file+".bak", old, 0o600)
	}
	return os.Rename(tmp, file)
}

func handler(key, host string, alive chan<- int) http.Handler {
	m := http.NewServeMux()
	site, _ := fs.Sub(web, "docs")
	m.Handle("GET /", http.FileServerFS(site))
	api := func(h http.HandlerFunc) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			if r.Header.Get("X-Key") != key {
				http.Error(w, "no", http.StatusForbidden)
				return
			}
			h(w, r)
		}
	}
	m.HandleFunc("GET /api/data", api(func(w http.ResponseWriter, r *http.Request) {
		mu.Lock()
		defer mu.Unlock()
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(data)
	}))
	m.HandleFunc("PUT /api/data", api(func(w http.ResponseWriter, r *http.Request) {
		n := state{}
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 64<<20)).Decode(&n); err != nil {
			http.Error(w, "dati non validi", http.StatusBadRequest)
			return
		}
		mu.Lock()
		defer mu.Unlock()
		next := state{}
		for k := range data {
			if n[k] == nil {
				http.Error(w, "dati incompleti", http.StatusBadRequest)
				return
			}
			next[k] = n[k]
		}
		old := data
		data = next
		if err := save(); err != nil {
			data = old
			http.Error(w, err.Error(), http.StatusInternalServerError)
		}
	}))
	// Resta aperta finché la finestra è aperta: quando si chiude, il programma termina.
	m.HandleFunc("GET /api/alive", api(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(200)
		w.(http.Flusher).Flush()
		alive <- 1
		<-r.Context().Done()
		alive <- -1
	}))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Host != host {
			http.Error(w, "no", http.StatusForbidden)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		m.ServeHTTP(w, r)
	})
}

func main() {
	if !lock() {
		message("Pagamenti è già aperto.")
		return
	}
	base, err := os.UserConfigDir()
	if err == nil {
		base = filepath.Join(base, "Pagamenti")
		file = filepath.Join(base, "dati.json")
		err = os.MkdirAll(base, 0o700)
	}
	if err == nil {
		err = load()
	}
	if err != nil {
		message("Non riesco a leggere i dati:\n" + err.Error() + "\n\nNon ho modificato nulla. La copia precedente è in dati.json.bak, nella cartella:\n" + base)
		return
	}
	l, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		message("Non riesco ad avviarmi:\n" + err.Error())
		return
	}
	k := make([]byte, 16)
	_, _ = rand.Read(k)
	key := hex.EncodeToString(k)
	alive := make(chan int, 8)
	host := l.Addr().String()
	go func() { _ = http.Serve(l, handler(key, host, alive)) }()
	if err := open("http://"+host+"/#"+key, base); err != nil {
		message("Non riesco ad aprire la finestra:\n" + err.Error())
		return
	}
	n, t := 0, time.NewTimer(90*time.Second)
	for {
		select {
		case d := <-alive:
			n += d
			if n > 0 {
				t.Stop()
			} else {
				t.Reset(4 * time.Second)
			}
		case <-t.C:
			mu.Lock() // attende un eventuale salvataggio in corso
			return
		}
	}
}
