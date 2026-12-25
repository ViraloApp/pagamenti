//go:build !windows

package main

import "fmt"

func lock() bool               { return true }
func message(s string)         { fmt.Println(s) }
func open(url, _ string) error { fmt.Println(url); return nil }
