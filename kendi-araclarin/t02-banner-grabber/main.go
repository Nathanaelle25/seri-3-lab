package main

import (
	"bufio"
	"fmt"
	"net"
	"os"
	"time"
)

func main() {
	if len(os.Args) < 3 {
		fmt.Println("Usage: go run main.go <target> <port>")
		os.Exit(1)
	}

	target := os.Args[1]
	port := os.Args[2]
	address := fmt.Sprintf("%s:%s", target, port)

	conn, err := net.DialTimeout("tcp", address, 2*time.Second)
	if err != nil {
		fmt.Printf("Error connecting: %v\n", err)
		return
	}
	defer conn.Close()

	fmt.Fprintf(conn, "GET / HTTP/1.0\r\n\r\n") // Send basic request
	conn.SetReadDeadline(time.Now().Add(2 * time.Second))

	scanner := bufio.NewScanner(conn)
	if scanner.Scan() {
		fmt.Printf("Banner from %s:\n%s\n", address, scanner.Text())
	} else if err := scanner.Err(); err != nil {
		fmt.Printf("Error reading: %v\n", err)
	}
}
