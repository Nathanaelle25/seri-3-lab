package main

import (
	"fmt"
	"net"
	"os"
	"strconv"
	"sync"
	"time"
)

func scanPort(ip string, port int, wg *sync.Sync) {
	defer wg.Done()
	address := fmt.Sprintf("%s:%d", ip, port)
	conn, err := net.DialTimeout("tcp", address, 1*time.Second)
	if err == nil {
		fmt.Printf("[+] Port %d is open\n", port)
		conn.Close()
	}
}

func main() {
	if len(os.Args) < 2 {
		fmt.Println("Usage: go run main.go <target-ip>")
		os.Exit(1)
	}

	target := os.Args[1]
	fmt.Printf("Scanning target: %s\n", target)

	var wg sync.WaitGroup
	// Scan common ports
	for port := 1; port <= 1024; port++ {
		wg.Add(1)
		go scanPort(target, port, &wg)
	}
	wg.Wait()
	fmt.Println("Scan finished.")
}
