# Görev Başlığı: G1 — OWASP Top 10 Haritalama

### Amaç
Web uygulamalarında en sık rastlanan 10 güvenlik riskini (OWASP Top 10) anlamak ve popüler açık kaynaklı projelerin bu risklere karşı aldığı önlemleri analiz etmek.

### Uygulama Adımları
1. Orta ölçekli bir açık kaynak projesi (Supabase) seçildi.
2. Projenin tech stack'i (TS, Go, PostgreSQL) ve güvenlik mimarisi incelendi.
3. OWASP listesinden 5 kategori ile projenin savunma yöntemleri eşleştirildi.

### Bulgular & Ekran Görüntüleri
Supabase, PostgreSQL RLS (Row Level Security) kullanarak A01 (Broken Access Control) riskini doğrudan veritabanı seviyesinde çözer. Ancak RLS kapatılırsa, anon key üzerinden veri sızıntısı riski bulunmaktadır.

### Çözüm & Öneri
- Her tablo için her zaman RLS politikaları aktif edilmelidir.
- API anahtarları yetki kontrolleri (AuthZ) ile sınırlandırılmalıdır.
