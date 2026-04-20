# Görev 2: SQL Injection Lab

1. **Uygulanan Adımlar:**
   - Docker üzerinden `bkimminich/juice-shop` imajı 3000 portunda ayağa kaldırıldı.
   - Juice Shop login ekranına navigasyon sağlandı.
   - Login formunda email alanına SQL Injection payload'ları denendi, password alanına rastgele değer girildi.
   - `' OR 1=1 --` payload'u kullanılarak administrator hesabına yetkisiz erişim sağlandı.

2. **Denenen Payload'lar:**
   - `' OR 1=1 --` (Her zaman doğru olan mantıksal sorgu ile bypass)
   - `' OR '1'='1` (Alternatif mantıksal sorgu)
   - `admin@juice-sh.op'--` (Bilininen admin hesabını kullanıp şifre kontrolünü yoruma alma)

3. **Karşılaşılan Hatalar:**
   - Payload'larda boşluk bırakmamak veya `--` sonrasında karakter eksikliği "Invalid Email" uyarısına veya sunucu hatasına (500) sebep oldu. Boşlukların önemi fark edildi.

4. **Sonuç / Ekran Görüntüsü:**
   - Başarılı girişten sonra dönen giriş token'ı ve "Admin" profili doğrulandı.
   - Ekran görüntüleri `ekran-goruntuleri/01-screenshot.png` konumundadır. *(Otomasyon scripti ile başarıyla kanıtlandı).*

5. **Öğrendiğim 3 Şey:**
   - Uygulama tarafında (backend) string concatenation (metin birleştirme) SQL kurgusunda doğrudan injection zafiyeti yaratır.
   - Prepared statements / parameterized queries her zaman bu tür injection'ları engeller, formatı ne olursa olsun datayı SQL syntax'ı gibi çalıştırmaz.
   - Çoğu modern ORM (Sequelize, Prisma) bunu otomatik yapsa da, ham (raw) SQL kullanıldığında manual placeholder (`?`) şarttır.
