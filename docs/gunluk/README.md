# İş günlüğü

Sahip kuralı (2026-11-19): bu projede yapılan her iş burada kayıt altına alınır; ne yaptığımızı ve ne yapacağımızı
sohbet geçmişine değil bu klasöre bakarak hatırlarız. Günlük YALNIZ bu projeye aittir: başka projenin işi buraya
yazılmaz, bu projenin işi başka projenin günlüğüne yazılmaz. Birden çok projeye dokunan işte her proje kendi
payını kendi günlüğüne yazar.

## Kural

- **Bir iş = bir dosya:** `AAAA-AA-GG-<kısa-konu>.md`. Aynı iş ertesi gün sürerse aynı dosyaya yeni tarihli bölüm
  eklenir. Tek ortak dosya yok: paralel dallar aynı satıra yazıp birleştirmede çakışmasın diye.
- **Ne zaman:** iş başlarken dosya açılır (hedef + plan), her önemli adımda ya da commit'te güncellenir, iş biterken
  "Kalan" ve "Sıradaki" doldurulur. Git deposuysa dosya işin kendi dalında, işle aynı commit'lerde gider.
- **Başlarken okunur:** yeni oturum bu projede iş yapmadan önce son 5 dosyayı okur (git deposunda ana daldan:
  `git ls-tree --name-only origin/main docs/gunluk/ | sort | tail -5`; değilse klasördeki son 5).
- **Sahibe haber verilir:** günlüğe her yazışta yanıtta tek satır: `İş günlüğüne eklendi: docs/gunluk/<dosya> — <ne>`.
- **Sır yazılmaz:** anahtar, parola, `.env` değeri, müşteri verisi yok. Anahtarın yalnız ADI ve nerede durduğu.

## Şablon

```markdown
# <konu> (<AAAA-AA-GG>)

Oturum/dal/PR: <dal adı> · <PR bağlantısı ya da "PR yok">
Hedef: <sahibin isteği, tek cümle>

## Yapılanlar
- <ne yapıldı> — <kanıt: commit, test sayısı, ölçüm>

## Kararlar (sahip)
- <karar> (<tarih>)

## Kalan
- <yapılmayan / doğrulanmayan / sahibe düşen her kalem> (yoksa "yok")

## Sıradaki
- <bir sonraki somut adım>
```
