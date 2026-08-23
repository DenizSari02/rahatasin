# Districts audit

Oluşturulma: 2026-08-22T14:43:10.767Z

- İlçe sayısı (dataset): **973**
- District landing URL: **973**
- İl sayısı: **81**
- Duplicate ID: **0**
- Province içi slug çarpışması: **0**
- Sonuç: **PASS**

## Arama

- `igd`: PASS → Iğdır — Iğdır; Niğde — Niğde; Altunhisar — Niğde; Aralık — Iğdır; Bor — Niğde
- `ığd`: PASS → Iğdır — Iğdır; Niğde — Niğde; Altunhisar — Niğde; Aralık — Iğdır; Bor — Niğde
- `igdir`: PASS → Iğdır — Iğdır; Aralık — Iğdır; Karakoyunlu — Iğdır; Merkez — Iğdır; Tuzluca — Iğdır
- `karabaglar`: PASS → Karabağlar — İzmir
- `bor`: PASS → Bor — Niğde; Borçka — Artvin; Bornova — İzmir; Keçiborlu — Isparta; Uluborlu — Isparta
- `geb`: PASS → Gebze — Kocaeli
- `tuz`: PASS → Tuzla — İstanbul; Tuzluca — Iğdır; Tuzlukçu — Konya
- `tuzluca`: PASS → Tuzluca — Iğdır

## Landing

- `/izmir/karabaglar-nakliyat`: PASS
- `/izmir/bornova-nakliyat`: PASS
- `/istanbul/kadikoy-nakliyat`: PASS
- `/kocaeli/gebze-nakliyat`: PASS
- `/igdir/tuzluca-nakliyat`: PASS
- `/samsun/19-mayis-nakliyat`: PASS

## İlçe talepleri

- Bornova, İzmir → ankara: province ok, label ok, catalog `/izmir-ankara-nakliyat?origin=d%3Aizmir%3Abornova&destination=ankara`
- Karabağlar, İzmir → istanbul: province ok, label ok, catalog `/izmir-istanbul-nakliyat?origin=d%3Aizmir%3Akarabaglar&destination=istanbul`
- Gebze, Kocaeli → izmir: province ok, label ok, catalog `/kocaeli-izmir-nakliyat?origin=d%3Akocaeli%3Agebze&destination=izmir`
- Bodrum, Muğla → istanbul: province ok, label ok, catalog `/bodrum-istanbul-nakliyat?origin=d%3Amugla%3Abodrum&destination=istanbul`
- Tuzluca, Iğdır → adana: province ok, label ok, pair `/igdir-adana-nakliyat?origin=d%3Aigdir%3Atuzluca&destination=adana`
- Kadıköy, İstanbul → antalya: province ok, label ok, catalog `/istanbul-antalya-nakliyat?origin=d%3Aistanbul%3Akadikoy&destination=antalya`
- Aliağa, İzmir → bursa: province ok, label ok, catalog `/izmir-bursa-nakliyat?origin=d%3Aizmir%3Aaliaga&destination=bursa`
