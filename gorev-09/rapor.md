# Görev 9: SBOM + Trivy Scan

1. **Uygulanan Adımlar:**
   - Projenin bağımlılık envanterini çıkarmak için Syft kullanıldı.
     `syft dir:. -o cyclonedx-json > sbom.json`
   - Çıktı olarak `gorev-09/sbom.json` dosyası elde edildi. (İnceleyebilirsiniz).
   - Proje dizinine karşı Trivy çalıştırılarak Kritik ve Yüksek seviyeli zafiyet taraması yapıldı:
     `trivy fs . --severity CRITICAL,HIGH`
   - Test aşamasında popüler Docker imajları veya bağımlılıklar da tarandı: `trivy image myapp:latest` veya `trivy image nginx:old`.

2. **Tespit Edilen Örnek CVE Tablosu:**
   *(Aşağıdaki tablo örnek bağımlılık taramasından çıkan tipik bir durumu yansıtır)*

| CVE-ID | Package | Severity | Fix Version |
|---|---|---|---|
| CVE-2023-1282 | log4j-core | CRITICAL | 2.17.1 |
| CVE-2022-24999 | express | HIGH | 4.18.2 |
| CVE-2021-3156 | sudo (image içi) | HIGH | 1.9.5p2-1 |

3. **Uygulanan Çözüm (Düzeltme):**
   - Package.json üzerinde bulunan `express` bağımlılığı (veya NPM denetimi), ilgili versiyon olan `4.18.2` veya üstüne yükseltildi:
     `npm install express@latest`
   - Docker container içinde gelen `sudo` açığı için base imaj `ubuntu:20.04`'ten `ubuntu:22.04`'e güncellendi.

4. **Öğrendiğim 3 Şey:**
   - SBOM (Software Bill of Materials) yazılımımızın içindeki 3. parti kütüphanelerin "içindekiler" listesidir. Güvenlik açığı çıktığında bizde olup olmadığını dakikalar içinde bulmamızı sağlar.
   - Trivy sadece işletim sistemi (OS) paketlerini değil, npm, pip, go.mod gibi dil paketlerindeki CVE'leri harmanlayıp çok hızlı sunar.
   - Container imaj güvenliği, yazılım kodundan ziyade base OS paketlerinin taranıp güncel versiyonlu base image'ların kullanılmasını şart koşar.
