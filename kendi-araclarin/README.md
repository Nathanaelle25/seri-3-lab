# Bonus Paket B: Kendi Araçlarını Yaz

Bu klasörde, standart Go kütüphaneleri kullanılarak (3. parti paket kullanmadan) yazılmış 5 adet güvenlik aracı bulunmaktadır.

## Araçlar:
1. **T01: TCP Port Scanner**
   - Belirtilen hedefteki portları tarar.
   - Kullanım: `go run kendi-araclarin/t01-port-scanner/main.go <ip>`

2. **T02: Banner Grabber**
   - Hedef porttaki servis bilgisini (banner) çeker.
   - Kullanım: `go run kendi-araclarin/t02-banner-grabber/main.go <host> <port>`

3. **T03: Security Headers Checker**
   - Bir URL adresinin güvenlik başlıklarını (CSP, HSTS vb.) kontrol eder.
   - Kullanım: `go run kendi-araclarin/t03-headers-checker/main.go <url>`

4. **T04: Directory/Path Fuzzer**
   - Web sunucusunda gizli olabilecek dizinleri (admin, .env vb.) tarar.
   - Kullanım: `go run kendi-araclarin/t04-dir-fuzzer/main.go <base-url>`

5. **T05: TLS Config Auditor**
   - Sunucunun TLS versiyonunu ve sertifika detaylarını analiz eder.
   - Kullanım: `go run kendi-araclarin/t05-tls-auditor/main.go <host>:443`
