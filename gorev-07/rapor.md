# Görev Başlığı: G7 — Nmap + ZAP Taraması

### Amaç
Otomatik tarama araçları ile uygulama ve ağ üzerindeki açık kapıları, servis versiyonlarını ve web zafiyetlerini tespit etmek.

### Uygulama Adımları
1. 
map -sV ile port ve versiyon analizi yapıldı.
2. OWASP ZAP Baseline taraması docker üzerinden çalıştırıldı.
3. HTML raporu oluşturulup yüksek riskli bulgular incelendi.

### Bulgular & Ekran Görüntüleri
CSP eksikliği ve X-Powered-By bilgisinin sızdırılması temel bulgular olarak raporlandı.
![ZAP Raporu](./gorev-07/ekran-goruntuleri/zap-report.png)

### Çözüm & Öneri
- pp.disable('x-powered-by') ile sunucu bilgisi gizlenmelidir.
- ZAP sonuçları CI/CD'ye entegre edilmelidir.
