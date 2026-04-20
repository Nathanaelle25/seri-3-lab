package main

import (
	"fmt"
	"net/http"
	"os"
	"strings"
	"time"
)

func main() {
	if len(os.Args) < 2 {
		fmt.Println("Usage: go run main.go <base-url>")
		os.Exit(1)
	}

	baseURL := os.Args[1]
	if !strings.HasSuffix(baseURL, "/") {
		baseURL += "/"
	}

	wordlist := []string{
		"admin", "login", "api", ".env", "config", "backup", "db", "uploads", "test", "dev",
	}

	client := &http.Client{
		Timeout: 5 * time.Second,
	}

	fmt.Printf("Fuzzing paths on %s:\n", baseURL)
	for _, path := range wordlist {
		url := baseURL + path
		resp, err := client.Get(url)
		if err != nil {
			fmt.Printf("[!] Error checking %s: %v\n", url, err)
			continue
		}
		defer resp.Body.Close()

		if resp.StatusCode != http.StatusNotFound {
			fmt.Printf("[+] Found: %s (Status: %d)\n", url, resp.StatusCode)
		}
	}
}
