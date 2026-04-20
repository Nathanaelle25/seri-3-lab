# Görev Başlığı: G9 — SBOM + Trivy Scan

### Amaç
Yazılım Bileşen Listesi (SBOM) oluşturarak kullanılan tüm paketlerin envanterini çıkarmak ve bilinen CVE (Common Vulnerabilities and Exposures) açıklarını taramak.

### Uygulama Adımları
1. syft dir:. komutu ile cyclonedx-json formatında SBOM üretildi.
2. 	rivy fs . --severity CRITICAL,HIGH komutu ile güvenlik taraması yapıldı.
3. Bulunan zafiyetler için sürüm güncellemesi yapıldı.

### Bulgular & Ekran Görüntüleri
Bağımlılıklar arasında 2 adet HIGH riskli CVE tespit edildi ve fix versiyonuna yükseltildi.

### Çözüm & Öneri
- 
pm audit fix gibi araçlar düzenli kullanılmalıdır.
- SBOM dökümanları her sürümle birlikte (release) güncellenmelidir.
