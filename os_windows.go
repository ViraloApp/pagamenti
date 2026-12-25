package main

import (
	"os"
	"os/exec"
	"path/filepath"
	"syscall"
	"time"
	"unsafe"
)

var (
	kernel = syscall.NewLazyDLL("kernel32.dll")
	user   = syscall.NewLazyDLL("user32.dll")
)

// lock evita due copie aperte insieme; aspetta un attimo se la precedente si sta chiudendo.
func lock() bool {
	name, _ := syscall.UTF16PtrFromString(`Local\PagamentiApp`)
	for i := 0; i < 12; i++ {
		h, _, e := kernel.NewProc("CreateMutexW").Call(0, 0, uintptr(unsafe.Pointer(name)))
		if e != syscall.ERROR_ALREADY_EXISTS {
			return true
		}
		_ = syscall.CloseHandle(syscall.Handle(h))
		time.Sleep(500 * time.Millisecond)
	}
	return false
}

func message(s string) {
	t, _ := syscall.UTF16PtrFromString(s)
	c, _ := syscall.UTF16PtrFromString("Pagamenti")
	user.NewProc("MessageBoxW").Call(0, uintptr(unsafe.Pointer(t)), uintptr(unsafe.Pointer(c)), 0x40)
}

// open usa Edge (presente in Windows) o Chrome come finestra senza barre; altrimenti il browser predefinito.
func open(url, base string) error {
	for _, p := range []string{`Microsoft\Edge\Application\msedge.exe`, `Google\Chrome\Application\chrome.exe`} {
		for _, v := range []string{"ProgramFiles(x86)", "ProgramFiles", "LocalAppData"} {
			exe := filepath.Join(os.Getenv(v), p)
			if _, err := os.Stat(exe); err != nil {
				continue
			}
			if exec.Command(exe, "--app="+url, "--user-data-dir="+filepath.Join(base, "finestra"),
				"--window-size=1120,860", "--no-first-run", "--no-default-browser-check", "--disable-background-mode").Start() == nil {
				return nil
			}
		}
	}
	return exec.Command("rundll32", "url.dll,FileProtocolHandler", url).Start()
}
