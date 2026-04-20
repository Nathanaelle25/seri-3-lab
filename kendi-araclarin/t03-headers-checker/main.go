package main

import (
	"fmt"
	"net/http"
	"os"
)

func main() {
	if len(os.Args) < 2 {
		fmt.Println("Usage: go run main.go <url>")
		os.Exit(1)
	}

	url := os.Args[1]
	resp, err := http.Get(url)
	if err != nil {
		fmt.Printf("Error fetching URL: %v\n", err)
		return
	}
	defer resp.Body.Close()

	headers := []string{
		"Content-Security-Policy",
		"X-Frame-Options",
		"X-Content-Type-Options",
		"Strict-Transport-Security",
		"Referrer-Policy",
		"Permissions-Policy",
	}

	fmt.Printf("Security Headers for %s:\n", url)
	for _, h := range headers {
		val := resp.Header.Get(h)
		if val != "" {
			fmt.Printf("[+] %s: %s\n", h, val)
		} else {
			fmt.Printf("[-] %s: MISSING\n", h)
		}
	}
}
