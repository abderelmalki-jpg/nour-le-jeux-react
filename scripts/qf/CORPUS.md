# Corpus sourcé de la NOUR Question Factory

Corpus **local, gitigné** (≈ 70 Mo), reconstruisible à tout moment :

```bash
node scripts/fetch_corpus.mjs            # tout
node scripts/fetch_corpus.mjs --light    # sans les gros recueils et tafsirs
```

Recherche dedans :

```bash
node scripts/qf/search-corpus.mjs "الصبر"                 # partout
node scripts/qf/search-corpus.mjs "patience" --book bukhari
node scripts/qf/search-corpus.mjs "الرحمن" --quran
```

## Contenu (16 fichiers, 52 000+ textes)

| Fichier | Contenu | Source |
|---|---|---|
| quran-uthmani.json | 6 236 versets AR | api.quran.com/v4 |
| quran-fr-hamidullah.json | 6 236 versets FR (Hamidullah) | api.quran.com/v4 (trad. 31) |
| quran-en-sahih-intl.json | 6 236 versets EN (Sahih International) | api.quran.com/v4 (trad. 20) |
| hadith-bukhari.json | 7 277 hadiths AR+EN | hadith-json v1.2.0 (sunnah.com) |
| hadith-muslim.json | 7 459 | id. |
| hadith-abudawud.json | 5 276 | id. |
| hadith-tirmidhi.json | 4 053 | id. |
| hadith-nasai.json | 5 768 | id. |
| hadith-ibnmajah.json | 4 345 | id. |
| hadith-musnad-ahmad.json | 1 374 | id. |
| hadith-muwatta.json | 1 985 | id. |
| hadith-nawawi40.json | 42 | id. |
| hadith-qudsi40.json | 40 | id. |
| hadith-adab-mufrad.json | 1 326 | id. |
| hadith-riyad-salihin.json | 1 896 | id. |
| hadith-bulugh-maram.json | 1 767 | id. |

## Couverture de la bibliothèque (28 ouvrages)

- **12 ouvrages en JSON structuré AR/EN** : les Six Livres, Musnad Ahmad, Muwatta, Nawawi 40,
  Qudsi 40, Adab al-Mufrad, Riyad as-Salihin, Bulugh al-Maram.
- **Non structurés (PDF/HTML, manuel)** : Kitab at-Tawhid, Usul ath-Thalatha, Qawa'id al-Arba',
  Wasitiyya, Tahawiyya, Jami' al-Ulum, Wabil as-Sayyib, Madarij, Hisn al-Muslim, Umdat al-Ahkam,
  Tafsir Ibn Kathir, Tafsir as-Sa'di, Qasas al-Anbiya, Zad al-Ma'ad, Siyar, Bidaya — tous disponibles
  gratuitement sur shamela.ws / waqfeya.net / quran.com (textes classiques, domaine public).

## Règle d'or inchangée

Le dataset hadith ne contient **pas les degrés d'authenticité** : chaque hadith choisi pour une
question est vérifié récit par récit sur **dorar.net** (manuel — Cloudflare bloque l'automatisation)
avant d'entrer dans la banque. L'IA prépare et contrôle ; elle ne décide jamais seule de ce qui est
religieusement correct.
