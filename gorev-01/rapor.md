# Görev 1: OWASP Top 10 Haritalama

1. **Uygulanan Adımlar:**
   - Açık kaynaklı proje olarak **Supabase** seçildi.
   - Supabase ana mimarisi ve GitHub Core deposu incelendi. Tech stack: TypeScript, Node.js, Go (Auth/GoTrue), PostgreSQL, PostgREST.
   - OWASP Top 10 listesinden 5 kategori Supabase'in mimarisine göre eşleştirildi.

2. **Haritalama Tablosu:**

| Kategori | Koruma Yöntemi | Supabase Yaklaşımı |
|---|---|---|
| **A01:2021-Broken Access Control** | DB seviyesinde RLS (Row Level Security) | PostgreSQL RLS politikaları ile kullanıcıların sadece kendi verilerine erişimi zorunlu kılınmıştır. |
| **A03:2021-Injection** | ORM/PostgREST kullanımı | SQL sorguları PostgREST üzerinden otomatik parameterized query olarak çalıştırılır, doğrudan SQL Injection engellenir. |
| **A07:2021-Identification and Auth Failures** | Güvenli Session, MFA | Auth servisi (GoTrue) Go ile yazılmıştır. Bcrypt hashleme, MFA desteği ve JWT tabanlı güvenli session yönetimi sunar. |
| **A05:2021-Security Misconfiguration** | Panel uyarıları, default kapalı erişim | Yeni tablo oluşturulduğunda kullanıcı arayüzü "RLS is disabled" şeklinde uyarı verip misconfiguration'ı önlemeye çalışır. |
| **A08:2021-Software and Data Integrity** | CI/CD Pipeline kontrolleri | Tüm resmi imajlar GitHub Actions üzerinden release edilir ve SBOM destekli kontrollerden geçirilir. |

3. **Eksik/Riskli Bulunan Konu (Detaylı Analiz):**
   - **Risk:** Supabase'in `anon_key` değeri (Anonymous API Key) doğası gereği public'tir ve frontend JS kodunda hard-coded bulunur.
   - Eğer geliştirici bir tablo oluşturur ve **RLS politikalarını açmayı unutursa**, public anahtar ile `anon` rolü veritabanındaki her şeyi silebilir veya okuyabilir.
   - *Örnek saldırı kod parçası (Client-side konsolundan çalıştırılabilir):*
     ```javascript
     const { data, error } = await supabase.from('users').select('*');
     ```
   - Yukarıdaki kod RLS kapalıysa bütün kullanıcı verisini dışarı sızdırır.

4. **Kişisel İçgörü (Öğrendiğim 3 Şey):**
   - Veritabanı seviyesinde RLS kullanmak, backend API'de authorization (yetki) yazmaktan daha köklü bir çözümdür.
   - "Güvenli Varsayılanlar" (Secure Defaults) çok önemli; UI tabanlı uyarılar zafiyetlerin büyük çoğunluğunu engeller.
   - API key'lerin public olması RLS yoksa çok tehlikeli, RLS varsa tamamen güvenlidir.
