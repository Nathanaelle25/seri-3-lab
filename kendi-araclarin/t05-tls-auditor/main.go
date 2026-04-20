package main

import (
	"crypto/tls"
	"fmt"
	"os"
	"time"
)

func main() {
	if len(os.Args) < 2 {
		fmt.Println("Usage: go run main.go <host>:<port>")
		os.Exit(1)
	}

	address := os.Args[1]
	conf := &tls.Config{
		InsecureSkipVerify: true,
	}

	conn, err := tls.DialWithDialer(&net.Dialer{Timeout: 5 * time.Second}, "tcp", address, conf)
	if err != nil {
		fmt.Printf("Error connecting: %v\n", err)
		return
	}
	defer conn.Close()

	state := conn.ConnectionState()
	fmt.Printf("TLS Auditor for %s:\n", address)
	fmt.Printf("[+] Version: %x\n", state.Version)
	fmt.Printf("[+] Cipher Suite: %x\n", state.CipherSuite)
	fmt.Printf("[+] Peer Certificates: %d found\n", len(state.PeerCertificates))

	if len(state.PeerCertificates) > 0 {
		cert := state.PeerCertificates[0]
		fmt.Printf("[+] Subject: %s\n", cert.Subject.CommonName)
		fmt.Printf("[+] Issuer: %s\n", cert.Issuer.CommonName)
		fmt.Printf("[+] Expires: %s\n", cert.NotAfter.Format(time.RFC822))
	}
}

// Helper imports that were missing in thought but needed for code
import "net"
