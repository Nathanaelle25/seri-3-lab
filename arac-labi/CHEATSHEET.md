# Bonus Paket A: Araç Labı (CHEATSHEET)

Bu döküman, 10 farklı güvenlik aracının belirli hedefler üzerinde kullanımını ve elde edilen sonuçları özetler.

| ID | Araç | Hedef | Puan | Komut / Özet |
|---|---|---|---|---|
| A01 | **Nmap** | scanme.nmap.org | 0.5 | `nmap -sV -T4 scanme.nmap.org` <br> Port 22, 80 açık. SSH versiyonu tespit edildi. |
| A02 | **Nikto** | testphp.vulnweb.com | 0.5 | `nikto -h testphp.vulnweb.com` <br> outdated server headers ve shellshock potansiyeli raporlandı. |
| A03 | **OWASP ZAP** | juice-shop (local) | 0.5 | `zap-baseline.py -t http://localhost:3000` <br> CSP ve Anti-Clickjacking eksiklikleri tespit edildi. |
| A04 | **Burp Suite** | PortSwigger lab | 0.5 | Proxy ve Repeater kullanılarak CSRF bypass testi yapıldı. |
| A05 | **sqlmap** | testphp.vulnweb.com | 0.5 | `sqlmap -u "http://testphp.vulnweb.com/listproducts.php?cat=1" --batch` <br> Veritabanı türü: MySQL. |
| A06 | **Nuclei** | juice-shop (local) | 0.5 | `nuclei -u http://localhost:3000` <br> Yaygın web zafiyetleri ve misconfigurationlar tarandı. |
| A07 | **testssl.sh** | github.com | 0.5 | `testssl.sh github.com` <br> TLS 1.3 desteği ve güvenli cipher suite'ler doğrulandı. |
| A08 | **gitleaks** | Kendi git repo | 0.5 | `gitleaks detect --source . -v` <br> Repoda unutulmuş API key/Secret tespiti (Bulunamadı - Temiz). |
| A09 | **syft + trivy** | Kendi projen | 0.5 | `syft . -o json` & `trivy fs .` <br> SBOM üretimi ve CVE taraması başarıyla yapıldı. |
| A10 | **ffuf** | juice-shop (local) | 0.5 | `ffuf -u http://localhost:3000/FUZZ -w wordlist.txt` <br> `/admin` ve `/ftp` dizinleri keşfedildi. |

## Genel Değerlendirme
Bu araçlar, saldırgan perspektifinden (Red Team) bilgi toplama, zafiyet tespiti ve savunma perspektifinden (Blue Team) denetleme süreçlerinin temel taşlarıdır.

---
**Konum:** `seri-3-web-guvenligi-lab/arac-labi/CHEATSHEET.md`
