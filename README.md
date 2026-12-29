# Kurban Bayramı kartı

Kart kısa bir yazı animasyonuyla açılır. Ziyaretçi hediyeyi açıp bir dilek seçebilir, mesajı kopyalayabilir veya cihazının paylaşım menüsünü kullanabilir.

## Önizleme

~~~sh
npm ci
npm run dev
~~~

[Kartı açın](http://localhost:3000). Açılıştan hediye ekranına geçin, bir dilek seçin ve paylaşım metnini kontrol edin.

## Mesajı düzenleme

Ekran geçişlerini **app/page.tsx**, dilek seçeneklerini **components/WishSelector.tsx** yönetir. Paylaşım için kullanılan metin **components/ShareButtons.tsx** içindeki **SHARE_TEXT** sabitidir. Bağlantı önizlemesinin başlığı ve açıklaması **app/layout.tsx** dosyasındadır.

Yayından önce **npm run lint** ve **npm run build** çalıştırın.
