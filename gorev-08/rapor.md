# Görev Başlığı: G8 — SAST Pipeline (Semgrep)

### Amaç
Statik kod analizi (SAST) ile geliştirme aşamasında (Shift Left) kod içindeki zafiyetleri otomatik olarak yakalamak.

### Uygulama Adımları
1. .github/workflows/semgrep.yml dosyası oluşturuldu.
2. Bilinçli olarak eval() içeren güvensiz bir JS fonksiyonu eklendi.
3. GitHub Actions üzerinde tarama hatasının alınması sağlandı.

### Bulgular & Ekran Görüntüleri
Semgrep, eval() kullanımını "Injection" riski olarak doğru bir şekilde işaretledi.

### Çözüm & Öneri
- Geliştirici ortamında pre-commit hook'ları kullanılmalıdır.
- Kritik zafiyet tespit edildiğinde pipeline durdurulmalıdır.
