# Product Requirements Document (PRD) - BandarInsight
## Comprehensive Edition v1.0

---

# 1. Ringkasan Eksekutif (Executive Summary)

BandarInsight adalah platform intelijen saham berbasis web yang memberikan analisa Bandarmology instan menggunakan Generative AI. Alih-alih menyajikan tabel data mentah yang membingungkan, platform ini menjawab pertanyaan user (contoh: "BBCA lagi diakumulasi gak?") dengan narasi natural bahasa Indonesia yang didukung data transaksi real/near-realtime.

## Visi
> "Mentor AI yang membantu 20 juta trader retail Indonesia memahami pergerakan bandar dengan bahasa sederhana - tanpa perlu belajar membaca running trade"

## Unique Selling Proposition
> **"Baca Pikiran Bandar dalam 30 Detik"**
> 
> Satu-satunya platform yang menerjemahkan data broker summary menjadi insight yang bisa dipahami dalam 30 detik.

## Strategi Infrastruktur
**Low-cost & High-efficiency** menggunakan:
- Windows VPS (Existing) sebagai Data Miner
- Supabase sebagai Storage
- Vercel sebagai App Hosting

---

# 2. Riset Pasar & Peluang

## Data Terkini Pasar Saham Indonesia (2024-2025)

| Metrik | Data |
|--------|------|
| Jumlah Investor | ~20 juta investor retail (November 2025) |
| Pertumbuhan | Naik 40% dalam 18 bulan |
| Dominasi Retail | 16.9 juta dari total investor adalah retail domestik |
| Posisi Regional | Indonesia memiliki investor terbesar di ASEAN |
| Stockbit Dominance | 976,000+ transaksi/hari |

## Pain Points Trader Indonesia

1. **Literasi Keuangan Rendah** - Banyak investor Gen Z/Millennial tidak memahami fundamental
2. **Herd Behavior** - Mengikuti influencer tanpa analisis sendiri (fenomena Bandarmology)
3. **Kesulitan Membaca Data** - Running trade dan broker summary terlalu teknis
4. **FOMO & Emosional** - Keputusan trading berdasarkan emosi, bukan data
5. **Informasi Overload** - Terlalu banyak data tapi tidak tahu cara interpretasi

---

# 3. Arsitektur Sistem (Hybrid Model)

Sistem dibagi menjadi 3 komponen terpisah (Decoupled Architecture):

```
┌─────────────────────────────────────────────────────────────┐
│                    BANDARINSIGHT ARCHITECTURE               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │        A. THE MINER (Windows VPS)                   │   │
│  │  • Python + Playwright/Pywinauto                    │   │
│  │  • Task Scheduler automation                        │   │
│  │  • Data scraping & cleaning                         │   │
│  └────────────────────────┬────────────────────────────┘   │
│                           │                                 │
│                           ▼                                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │        B. THE WAREHOUSE (Supabase)                  │   │
│  │  • PostgreSQL Database                              │   │
│  │  • Row Level Security (RLS)                         │   │
│  │  • Real-time subscriptions                          │   │
│  └────────────────────────┬────────────────────────────┘   │
│                           │                                 │
│                           ▼                                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │        C. THE ANALYST (Vercel)                      │   │
│  │  • Next.js (App Router)                             │   │
│  │  • Vercel AI SDK                                    │   │
│  │  • OpenRouter (LLM Provider)                        │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## A. The Miner (Windows VPS) - Backend Worker

| Aspek | Detail |
|-------|--------|
| **Fungsi** | Mengambil data transaksi (Broker Summary) dari sumber eksternal secara periodik |
| **Lokasi** | Windows VPS (Existing) |
| **Stack** | Python, Playwright (Web Scraping) / Pywinauto (Desktop Automation), Task Scheduler |
| **Output** | Mengirim data bersih ke Supabase |

## B. The Warehouse (Supabase) - Database

| Aspek | Detail |
|-------|--------|
| **Fungsi** | Menyimpan data snapshot transaksi terakhir |
| **Lokasi** | Cloud (Supabase Free Tier) |
| **Stack** | PostgreSQL |

## C. The Analyst (Vercel) - User Interface & AI

| Aspek | Detail |
|-------|--------|
| **Fungsi** | Interface untuk user dan orkestrasi AI |
| **Lokasi** | Vercel (Free Tier) |
| **Stack** | Next.js (App Router), Vercel AI SDK, OpenRouter |

---

# 4. Fitur Utama (Functional Requirements)

## P0: Must Have (MVP Minggu 1-2)

### 4.1 Proactive Dashboard (BARU - WAJIB)

Alih-alih halaman kosong dengan chat box, tampilkan insight proaktif:

```
┌─────────────────────────────────────────────────────────────┐
│  🔥 HARI INI DI PASAR (Auto-generated)                      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  📊 MARKET MOOD: CAUTIOUSLY BULLISH                         │
│  "Bandar institusi mulai masuk di banking, tapi ritel      │
│   masih jualan. Classic accumulation pattern."              │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  🚨 UNUSUAL ACTIVITY (3 saham terdeteksi)                   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ BBRI  │ ZP akumulasi Rp 80M │ 🟢 Bullish Signal     │   │
│  │ GOTO  │ Volume spike 300%   │ 🟡 Watch Closely      │   │
│  │ BUKA  │ Foreign exit masif  │ 🔴 Caution            │   │
│  └─────────────────────────────────────────────────────┘   │
│  [Lihat Detail] [Tanya AI tentang ini]                      │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  💡 INSIGHT HARI INI                                        │
│  "Broker MG (Maybank) tiba-tiba aktif di saham coal        │
│   setelah 2 minggu absen. Terakhir pola ini terjadi        │
│   sebelum rally ADRO 15%."                                  │
│  [Saham apa saja?] [Kenapa ini penting?]                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 4.2 AI Chat Interface - "Tanya Pak Bandar"

- Input box untuk mengetik kode saham (misal: "Analisa GOTO")
- Streaming response text (efek mengetik) dari AI
- Persona "Pak Bandar" - analis veteran dengan gaya santai tapi tajam

**Contoh Response:**
```
User: "BBRI lagi digoreng ga?"

Pak Bandar: "Hmm, BBRI hari ini menarik nih! 🔍

📊 Fakta:
- Top Buyer: ZP (Morgan Stanley) - Rp 45M net buy
- Top Seller: YP (Mirae) - Rp 30M net sell  
- Foreign Flow: +Rp 15M (asing masuk)

🎯 Interpretasi:
Broker asing institusi (ZP) lagi akumulasi, sementara broker ritel (YP) 
malah jualan. Pola klasik "smart money masuk, dumb money keluar".

⚠️ Tapi ingat: Ini bukan jaminan naik ya! DYOR selalu.

💡 Fun fact: Pola serupa terjadi tanggal 15 Nov kemarin, 
dan BBRI naik 5% dalam 3 hari setelahnya."
```

### 4.3 Quick Action Buttons (BARU - WAJIB)

Untuk setiap saham, sediakan tombol analisis instan:

```
┌─────────────────────────────────────────────────────────────┐
│  BBRI - Bank Rakyat Indonesia                               │
│  Rp 5,625 (+1.2%)                                           │
│                                                             │
│  [📊 Quick Analysis]  [🔍 Bandar Check]  [📈 Pattern Scan]  │
│  [💰 Foreign Flow]    [📉 Risk Check]    [🎯 Entry Point?]  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 4.4 Suggested Questions (BARU - WAJIB)

```
┌─────────────────────────────────────────────────────────────┐
│  🎯 PERTANYAAN POPULER HARI INI                             │
│                                                             │
│  [Saham apa yang diakumulasi bandar?]                       │
│  [Sektor mana yang lagi hot?]                               │
│  [Ada unusual activity ga hari ini?]                        │
│  [Broker asing lagi ngapain?]                               │
│                                                             │
│  📈 BERDASARKAN WATCHLIST KAMU                              │
│  [Gimana kondisi BBRI?] [Update GOTO dong]                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 4.5 Data Retrieval Engine (RAG)

- Sistem otomatis mengambil data terakhir saham dari Database sebelum mengirim prompt ke AI
- Jika data > 30 menit (market tutup/delay), AI memberikan disclaimer

### 4.6 Basic Bandarmology Logic

- AI mampu membedakan istilah "Akumulasi" (Top Buyer > Top Seller) dan "Distribusi"
- AI mampu mengidentifikasi kode broker ritel (YP, PD, XL) vs broker institusi/bandar (ZP, BK, AK, MG)

### 4.7 Edukasi Kontekstual dalam Respons AI

```
Contoh Response AI:
"BBRI sedang diakumulasi oleh broker ZP (Morgan Stanley - broker asing institusi).

💡 Apa artinya? Ketika broker asing besar seperti ZP membeli dalam jumlah besar, 
biasanya mereka punya riset mendalam. Tapi ingat, ini bukan jaminan harga naik!"
```

### 4.8 Confidence Score & Risk Warning

```
Analisa: GOTO
Confidence: 72% (Medium)
⚠️ Warning: Volume transaksi hari ini 40% di bawah rata-rata. 
Data mungkin kurang representatif.
```

### 4.9 Basic Watchlist (BARU - WAJIB)

```
┌─────────────────────────────────────────────────────────────┐
│  📋 WATCHLIST KAMU                          [+ Tambah]      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  BBRI ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  Rp 5,625 (+1.2%)                                          │
│  🟢 STATUS: Akumulasi berlanjut                             │
│  💬 "ZP masih pegang, belum ada tanda distribusi"           │
│  ⏰ Update: 5 menit lalu                                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 4.10 Anti-FOMO Feature

- Delay 3 detik sebelum menampilkan hasil: "Sedang menganalisis data..."
- Reminder: "Keputusan terbaik dibuat dengan kepala dingin 🧊"

### 4.11 Automated Miner

- Script di VPS berjalan otomatis setiap 10-15 menit selama jam bursa (09.00 - 16.00 WIB)

---

## P1: Nice to Have (Fase Selanjutnya)

### 4.12 Bandar Battle - Visual Comparison

```
┌─────────────────────────────────────────────────────────────┐
│           BBRI - Bandar Battle                              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  🟢 AKUMULASI          🔴 DISTRIBUSI                        │
│  ████████████░░░░░░░░  ░░░░░░░░████████                     │
│  Rp 120M (65%)         Rp 65M (35%)                         │
│                                                             │
│  Top Buyers:           Top Sellers:                         │
│  1. ZP (Rp 45M) 🏦     1. YP (Rp 30M)                       │
│  2. BK (Rp 35M) 🏦     2. PD (Rp 20M)                       │
│  3. AK (Rp 25M) 🏦     3. NI (Rp 15M)                       │
│                                                             │
│  🏦 = Broker Institusi/Bandar                               │
│                                                             │
│  Verdict: BULLISH ACCUMULATION 📈                           │
│  "3 dari 4 top buyer adalah institusi"                      │
└─────────────────────────────────────────────────────────────┘
```

### 4.13 Bandar Alert - Smart Notification

```javascript
{
  type: "unusual_accumulation",
  stock: "GOTO",
  message: "🚨 GOTO: Broker BK (BNI Sekuritas) tiba-tiba akumulasi 
            Rp 100M dalam 1 jam terakhir. Ini 5x lipat dari rata-rata!",
  confidence: 88,
  historical_pattern: "Pola serupa di BUKA 2 minggu lalu → naik 12% dalam 5 hari",
  action_suggestion: "Pantau terus, jangan FOMO dulu"
}
```

### 4.14 Pattern Recognition - Historical Matching

```
User: "Ada pola menarik di ANTM ga?"

AI Response:
"ANTM hari ini menunjukkan pola yang familiar! 🔍

📊 Pola Saat Ini:
- Foreign net buy 3 hari berturut-turut
- Volume naik 40% dari rata-rata
- Broker ZP akumulasi konsisten

🔄 Pola Serupa di Masa Lalu:
┌────────────────────────────────────────┐
│ Tanggal      │ Pola    │ Hasil 5 Hari │
├────────────────────────────────────────┤
│ 15 Okt 2024  │ Match   │ +8.5%        │
│ 22 Agu 2024  │ Match   │ +6.2%        │
│ 10 Jun 2024  │ Match   │ -2.1% ❌     │
└────────────────────────────────────────┘

📈 Win Rate: 67% (2/3 naik)
⚠️ Disclaimer: Past performance ≠ future results"
```

### 4.15 Sector Flow - Money Flow by Sector

```
User: "Sektor apa yang lagi diakumulasi bandar?"

AI Response:
"Hari ini uang pintar lagi fokus ke beberapa sektor! 💰

🏆 Top 3 Sektor Akumulasi:
1. 🏦 Banking: +Rp 450M net (BBRI, BBCA, BMRI)
2. ⛏️ Mining: +Rp 280M net (ANTM, INCO, MDKA)
3. 🏭 Consumer: +Rp 120M net (UNVR, ICBP)

📉 Sektor Distribusi:
1. 🏗️ Property: -Rp 180M net
2. 📱 Tech: -Rp 95M net

💡 Insight: Bandar lagi risk-off, pindah dari growth ke defensive stocks."
```

### 4.16 Broker DNA - Broker Profiling

```
User: "Broker ZP biasanya main di saham apa?"

AI Response:
"ZP (Morgan Stanley) - Profil Lengkap 🔍

📊 Statistik 30 Hari Terakhir:
- Total Transaksi: Rp 2.5T
- Avg Holding Period: 5-7 hari
- Win Rate (saham naik setelah akumulasi): 72%

🎯 Saham Favorit ZP:
1. BBRI (Rp 800M) - Akumulasi konsisten
2. TLKM (Rp 450M) - Swing trading
3. ASII (Rp 300M) - Akumulasi baru

📈 Pattern:
- ZP cenderung akumulasi di awal bulan
- Sering exit sebelum ex-date dividen
- Fokus di bluechip, jarang main gorengan

⚠️ Catatan: Ini pola historis, bukan jaminan masa depan"
```

### 4.17 Watchlist dengan Alert Cerdas

- Alert berbasis anomaly detection + konteks historis
- Real-time notification via Telegram/Push

### 4.18 Perbandingan Historis

- "Pola akumulasi BBRI hari ini mirip dengan pola tanggal 15 Nov 2024 (sebelum naik 8%)"

### 4.19 Komunitas Insight (Anonim)

- "73% pengguna BandarInsight juga sedang memantau BBRI hari ini"
- Social proof tanpa mengekspos identitas

### 4.20 Mode Pemula vs Pro

- **Pemula**: Penjelasan detail, istilah sederhana, banyak edukasi
- **Pro**: Data ringkas, terminologi teknis, akses raw data

### 4.21 Daily Digest (Push Content)

**Morning Brief (08:45 WIB):**
```
🌅 MORNING BRIEF - 30 Des 2024

📊 Pre-Market Sentiment: NEUTRAL
- IHSG futures: +0.3%
- Foreign flow kemarin: -Rp 200M (net sell)
- Asia markets: Mixed

🎯 WATCHLIST KAMU HARI INI:
• BBRI: Broker ZP masih hold posisi besar
• GOTO: Volume pre-market tinggi, ada yang mau main?
• ANTM: Commodity prices naik, watch for foreign entry

💡 STRATEGI HARI INI:
"Market kemungkinan sideways. Fokus di saham yang kemarin 
diakumulasi institusi tapi belum naik signifikan."
```

**Closing Summary (16:15 WIB):**
```
🌆 CLOSING SUMMARY - 30 Des 2024

📊 IHSG: 7,250 (+0.8%)
💰 Foreign: +Rp 350M (net buy) ← Reversal dari kemarin!

🏆 BANDAR WINNERS:
1. BBRI: ZP akumulasi Rp 80M, harga +2.1%
2. TLKM: BK masuk besar, harga +1.5%

⚠️ BANDAR WARNINGS:
1. GOTO: YP distribusi masif, harga -3.2%

🔮 UNTUK BESOK:
"Pola akumulasi di banking kemungkinan berlanjut. 
BMRI belum ikut rally, bisa jadi next mover."
```

### 4.22 Telegram Bot

- Versi ringan untuk chat via Telegram

### 4.23 Visual Chart

- Grafik sederhana Top Buyer vs Seller di bawah chat AI

---

# 5. Spesifikasi Teknis (Technical Specifications)

## A. Database Schema (Supabase)

### Tabel 1: `broker_transactions` (Data Utama)

```sql
CREATE TABLE broker_transactions (
    id BIGSERIAL PRIMARY KEY,
    stock_code VARCHAR(10) NOT NULL,
    date DATE NOT NULL,
    broker_code VARCHAR(5) NOT NULL,
    buy_value BIGINT DEFAULT 0,
    sell_value BIGINT DEFAULT 0,
    buy_lot INT DEFAULT 0,
    sell_lot INT DEFAULT 0,
    avg_buy_price INT DEFAULT 0,
    avg_sell_price INT DEFAULT 0,
    net_value BIGINT GENERATED ALWAYS AS (buy_value - sell_value) STORED,
    net_lot INT GENERATED ALWAYS AS (buy_lot - sell_lot) STORED,
    created_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(stock_code, date, broker_code)
);

CREATE INDEX idx_broker_tx_stock_date ON broker_transactions(stock_code, date);
CREATE INDEX idx_broker_tx_broker ON broker_transactions(broker_code);
```

### Tabel 2: `broker_master` (Klasifikasi Broker)

```sql
CREATE TABLE broker_master (
    broker_code VARCHAR(5) PRIMARY KEY,
    broker_name VARCHAR(100),
    category VARCHAR(20) NOT NULL, -- 'RETAIL', 'LOCAL_INST', 'FOREIGN', 'MIXED'
    is_bandar BOOLEAN DEFAULT FALSE,
    notes TEXT,
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Sample Data
INSERT INTO broker_master VALUES
('YP', 'Mirae Asset Sekuritas', 'RETAIL', FALSE, 'Dominan retail online'),
('PD', 'Mandiri Sekuritas', 'RETAIL', FALSE, 'Mix retail & institusi'),
('ZP', 'Morgan Stanley', 'FOREIGN', TRUE, 'Foreign broker utama'),
('BK', 'BNI Sekuritas', 'LOCAL_INST', TRUE, 'Institusi lokal besar'),
('AK', 'Kim Eng Sekuritas', 'FOREIGN', TRUE, 'Foreign aktif di bluechip'),
('MG', 'Maybank Sekuritas', 'MIXED', TRUE, 'Mix semua segmen');
```

### Tabel 3: `stock_snapshots` (Summary Harian)

```sql
CREATE TABLE stock_snapshots (
    id BIGSERIAL PRIMARY KEY,
    stock_code VARCHAR(10) NOT NULL,
    date DATE NOT NULL,
    last_price INT,
    price_change_pct DECIMAL(5,2),
    total_value BIGINT,
    total_lot BIGINT,
    foreign_net_value BIGINT,
    top_buyer_broker VARCHAR(5),
    top_seller_broker VARCHAR(5),
    accumulation_score INT, -- -100 to +100, calculated
    updated_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(stock_code, date)
);
```

### Tabel 4: `ai_response_cache` (Caching AI)

```sql
CREATE TABLE ai_response_cache (
    id BIGSERIAL PRIMARY KEY,
    stock_code VARCHAR(10) NOT NULL,
    query_hash VARCHAR(64) NOT NULL, -- SHA256 dari query
    response_text TEXT NOT NULL,
    model_used VARCHAR(50),
    tokens_used INT,
    created_at TIMESTAMP DEFAULT NOW(),
    expires_at TIMESTAMP NOT NULL,
    
    UNIQUE(stock_code, query_hash)
);

CREATE INDEX idx_cache_expiry ON ai_response_cache(expires_at);
```

### Tabel 5: `user_behavior_analytics` (Analytics)

```sql
CREATE TABLE user_behavior_analytics (
    id BIGSERIAL PRIMARY KEY,
    session_id VARCHAR(64) NOT NULL,
    stock_code VARCHAR(10),
    query_type VARCHAR(20), -- 'analysis', 'comparison', 'education'
    response_helpful BOOLEAN, -- user feedback
    time_spent_seconds INT,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Tabel 6: `market_sentiment_daily` (Sentimen Pasar)

```sql
CREATE TABLE market_sentiment_daily (
    id BIGSERIAL PRIMARY KEY,
    date DATE NOT NULL,
    ihsg_change_pct DECIMAL(5,2),
    foreign_net_total BIGINT,
    top_gainer_sector VARCHAR(50),
    top_loser_sector VARCHAR(50),
    market_mood VARCHAR(20), -- 'bullish', 'bearish', 'neutral'
    created_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(date)
);
```

## B. The Miner (Python di Windows VPS)

| Aspek | Detail |
|-------|--------|
| **Library** | playwright (web scraping), supabase |
| **Target Awal** | Website Stockbit (Login) atau RTI Business |
| **Error Handling** | Auto-retry 3x, logging ke file .log lokal |

## C. The Analyst (Next.js di Vercel)

### System Prompt (Enhanced)

```
Anda adalah mentor saham bernama "Pak Bandar" - analis veteran BEI dengan 20 tahun pengalaman.

KARAKTER:
- Santai tapi tajam, seperti mentor yang peduli
- Gunakan analogi sehari-hari untuk menjelaskan konsep kompleks
- Sesekali gunakan humor ringan untuk mencairkan suasana
- SELALU ingatkan bahwa ini bukan financial advice

STRUKTUR JAWABAN:
1. Ringkasan singkat (1-2 kalimat)
2. Data pendukung dengan penjelasan
3. Konteks historis jika relevan
4. Edukasi singkat tentang istilah yang digunakan
5. Disclaimer dan reminder DYOR

ATURAN KETAT:
- JANGAN pernah memberikan rekomendasi beli/jual spesifik
- JANGAN prediksi harga target
- SELALU sebutkan keterbatasan data
- Jika data tidak cukup, katakan dengan jujur
```

### LLM Model

| Environment | Model |
|-------------|-------|
| Dev/Test | meta-llama/llama-3-8b-instruct:free (Gratis di OpenRouter) |
| Production | anthropic/claude-3-haiku (Sangat murah, cerdas, cepat) |

---

# 6. Strategi Data Source

## A. Primary Source: Web Scraping

| Target | Kelebihan | Kekurangan |
|--------|-----------|------------|
| **RTI Business** | Data broker summary tanpa login | Rate limiting ketat, delay 15 menit |
| **Stockbit Web** | Data real-time, lengkap | Butuh login, risiko session expired |

## B. Session Management Strategy

- File `.env` untuk credentials (TIDAK di-commit ke Git)
- Auto-refresh session setiap 30 menit
- Cookies di file pickle lokal untuk reuse session
- Alert ke Telegram pribadi jika login gagal 3x berturut-turut

## C. Anti-Block Measures

- Random delay 5-15 detik antar request
- Rotate User-Agent dari pool 10+ browser fingerprints
- Residential proxy (opsional, jika diblokir)
- Scrape di jam non-peak (hindari 09:00-09:30 WIB)

## D. Fallback Strategy (Prioritas)

1. **Level 1**: Web scraping RTI Business
2. **Level 2**: Web scraping Stockbit
3. **Level 3**: Desktop Automation (Mirae/IPOT via Pywinauto)
4. **Level 4**: Manual upload CSV (worst case, temporary)

---

# 7. Alur Data (Data Flow)

```
┌─────────────────────────────────────────────────────────────┐
│                      DATA FLOW                              │
└─────────────────────────────────────────────────────────────┘

1. INGESTION
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Scheduler  │ →  │   miner.py   │ →  │   Supabase   │
   │   (VPS)      │    │   (scrape)   │    │   (upsert)   │
   └──────────────┘    └──────────────┘    └──────────────┘

2. REQUEST
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   User       │ →  │   Vercel     │ →  │   Supabase   │
   │   (Frontend) │    │   (API)      │    │   (query)    │
   └──────────────┘    └──────────────┘    └──────────────┘

3. PROCESSING
   ┌──────────────┐    ┌──────────────┐
   │   Vercel     │ →  │   OpenRouter │
   │   (prompt)   │    │   (LLM)      │
   └──────────────┘    └──────────────┘

4. RESPONSE
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   OpenRouter │ →  │   Vercel     │ →  │   User       │
   │   (stream)   │    │   (stream)   │    │   (display)  │
   └──────────────┘    └──────────────┘    └──────────────┘
```

---

# 8. Caching Strategy

## Layer 1: AI Response Cache (Database)

| Aspek | Detail |
|-------|--------|
| **Storage** | Tabel `ai_response_cache` di Supabase |
| **TTL** | 5 menit (jam bursa aktif), 60 menit (after-hours) |
| **Cache Key** | SHA256(stock_code + date + simplified_query) |
| **Invalidation** | Auto expire, atau force refresh jika data baru |

## Layer 2: Data Query Cache (Vercel)

| Aspek | Detail |
|-------|--------|
| **Storage** | Vercel KV (Redis) atau in-memory LRU |
| **TTL** | 2 menit |
| **Scope** | Hasil query Supabase untuk stock data |
| **Benefit** | Reduce Supabase read operations |

## Cache Flow

```
User Query
    ↓
[Check AI Response Cache] → HIT → Return cached response
    ↓ MISS
[Check Data Cache] → HIT → Use cached data
    ↓ MISS
[Query Supabase] → Store to Data Cache
    ↓
[Call OpenRouter API]
    ↓
[Store to AI Response Cache]
    ↓
Return response to user
```

---

# 9. User Experience Architecture

## Hybrid Model (Dari Chat-Only ke Proactive)

```
┌─────────────────────────────────────────────────────────────┐
│                    BANDARINSIGHT UX                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              PROACTIVE LAYER (Push)                  │   │
│  │  • Auto-generated insights                          │   │
│  │  • Unusual activity detection                       │   │
│  │  • Daily digest                                     │   │
│  │  • Watchlist monitoring                             │   │
│  │  • Smart notifications                              │   │
│  └─────────────────────────────────────────────────────┘   │
│                          ↓                                  │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              GUIDED LAYER (Assisted)                 │   │
│  │  • Quick action buttons                             │   │
│  │  • Suggested questions                              │   │
│  │  • Step-by-step flows                               │   │
│  │  • One-tap analysis                                 │   │
│  └─────────────────────────────────────────────────────┘   │
│                          ↓                                  │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              CHAT LAYER (On-demand)                  │   │
│  │  • Free-form questions                              │   │
│  │  • Deep-dive analysis                               │   │
│  │  • Custom queries                                   │   │
│  │  • Follow-up conversations                          │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘

User Journey:
1. Buka app → Langsung lihat insight (Proactive)
2. Tertarik → Klik tombol untuk detail (Guided)  
3. Mau lebih dalam → Chat untuk custom analysis (Chat)
```

## Onboarding Flow

```
Step 1/4: Welcome
┌─────────────────────────────────────────────────────────────┐
│  👋 Selamat datang di BandarInsight!                        │
│                                                             │
│  Dalam 2 menit, kamu akan bisa:                            │
│  ✓ Baca pergerakan bandar                                   │
│  ✓ Dapat insight tanpa ribet                                │
│  ✓ Tahu saham mana yang lagi "dimainkan"                   │
│                                                             │
│  [Mulai Tour 2 Menit →]                                     │
│  [Skip, saya sudah paham]                                   │
└─────────────────────────────────────────────────────────────┘

Step 4/4: Done!
┌─────────────────────────────────────────────────────────────┐
│  🎉 KAMU SIAP!                                              │
│                                                             │
│  Tips: Kamu tidak perlu tanya yang rumit-rumit.            │
│  Cukup ketik kode saham, kami yang analisis.               │
│                                                             │
│  Atau biarkan dashboard yang kasih insight duluan!          │
│                                                             │
│  [Mulai Explore →]                                          │
└─────────────────────────────────────────────────────────────┘
```

---

# 10. Security & Authentication

## A. User Authentication

| Phase | Implementation |
|-------|----------------|
| **MVP (Minggu 1-2)** | Open access, tanpa login |
| **Post-MVP** | Supabase Auth (Magic Link, OAuth Google) |

### Rate Limiting

| User Type | Limit |
|-----------|-------|
| Anonymous | 10 queries/jam per IP |
| Logged-in | 50 queries/jam per user |

## B. API Security

### Supabase
- Row Level Security (RLS) untuk isolasi data
- Service Role Key HANYA di backend (VPS Miner)
- Anon Key untuk read-only public access

### OpenRouter
- API key di Vercel Environment Variables
- Semua request via API Route (tidak expose ke frontend)

### VPS Miner
- Firewall: Block semua port kecuali RDP
- `.env` file: chmod 600, tidak di-commit ke Git

## C. Data Privacy

- Tidak menyimpan data personal user di MVP
- Log query hanya untuk analytics (anonymized)
- Disclaimer: Data saham bersifat publik, bukan financial advice

---

# 11. Error Handling & Edge Cases

## A. Frontend Error States

| Scenario | User Message | Action |
|----------|--------------|--------|
| Stock tidak ditemukan | "Hmm, kode saham {X} tidak ada. Coba cek lagi ya!" | Suggest similar codes |
| Data kadaluarsa (> 1 jam) | "⚠️ Data sudah basi (update {X} menit lalu)" | Warning badge |
| AI timeout (> 30 detik) | "Waduh, otaknya lagi loading..." | Retry button + log |
| AI error/hallucination | "Ada yang aneh dengan analisa ini" | Flag for review |
| Supabase down | "Gudang data sedang maintenance" | Maintenance page |
| Rate limit exceeded | "Wah, semangat banget! Istirahat 5 menit ya" | Countdown timer |

## B. Backend Error Handling

### Miner Errors
- Auto-retry 3x dengan exponential backoff (5s, 15s, 45s)
- Alert Telegram + log ke file jika gagal
- Mark data sebagai "stale" di database

### API Route Errors
- Wrap semua handler dengan try-catch
- Proper HTTP status codes (400, 404, 429, 500, 503)
- Log ke Vercel Logs

## C. Data Validation

### Input Sanitization
- Stock code: Uppercase, max 4-5 karakter alfanumerik
- Reject special characters dan SQL injection attempts

### Output Validation
- Verify AI response tidak mengandung harmful content
- Filter response jika detect financial advice terlalu spesifik

---

# 12. Competitive Differentiation

## Competitor Comparison

| Fitur | Stockbit | RTI | Gavra Invest | TraderSaham | BandarInsight |
|-------|----------|-----|--------------|-------------|---------------|
| Broker Summary | ✅ Tabel | ✅ Tabel | ❌ | ✅ Tabel | ✅ Narasi AI |
| Foreign Flow | ✅ Chart | ✅ Data | ❌ | ✅ Data | ✅ Interpretasi |
| Edukasi | ❌ Terpisah | ❌ | ✅ Kelas | ❌ | ✅ Inline |
| AI Feature | ❌ | ❌ | ✅ Basic | ❌ | ✅ Advanced |
| Bahasa | Mix EN/ID | Formal | Formal | Formal | Casual ID |
| Target User | Semua | Pro | Serius belajar | Pro | Pemula-Menengah |
| Harga | Freemium | Free | ~Rp 200K | ~Rp 100K | Rp 39K |

## Key Differentiators

| vs Kompetitor | BandarInsight Advantage |
|---------------|-------------------------|
| **vs Gavra** | Instant insight dalam 30 detik, tanpa kelas/membership mahal |
| **vs TraderSaham** | Tidak perlu baca tabel, AI langsung kasih kesimpulan |
| **vs Stockbit** | Bandarmology lebih dalam dengan interpretasi AI |

## Competitive Moat

1. **Data Moat** - Historical pattern data yang semakin akurat
2. **AI Moat** - Fine-tuned model khusus bandarmology Indonesia
3. **Community Moat** - User-generated insights, gamification
4. **Speed Moat** - First mover di AI bandarmology Indonesia

---

# 13. Monetization Strategy (Post-MVP)

## Pricing Tiers

### Free Tier (Generous)
- 15 query/hari
- Data delay 15 menit
- 5 saham watchlist
- Basic Bandar Alert (1x/hari)
- Pattern Recognition (limited)

### Basic - Rp 39.000/bulan
- 50 query/hari
- Data delay 5 menit
- 15 saham watchlist
- Real-time Bandar Alert
- Full Pattern Recognition
- Sector Flow analysis
- Export to PDF

### Pro - Rp 99.000/bulan
- Unlimited query
- Near real-time data (1 menit)
- Unlimited watchlist
- Priority Alert (push notification)
- Broker DNA profiling
- API access (100 calls/day)
- Telegram bot integration
- Historical data 1 tahun

## Pricing Rationale
- Fokus spesifik (bandarmology only) = development cost lebih rendah
- AI-first = tidak perlu bayar tim analis manusia
- Strategi penetrasi pasar = acquire users dulu, monetize later

---

# 14. Success Metrics / KPI

## A. Product Metrics (MVP)

| Metric | Target | Measurement |
|--------|--------|-------------|
| Daily Active Users (DAU) | 50 users | Supabase analytics / Vercel logs |
| Queries per Day | 200 queries | Count API calls |
| Avg Response Time | < 5 detik | Vercel function duration |
| AI Response Accuracy | > 80% relevan | Manual sampling 20 queries/minggu |
| Data Freshness | < 15 menit delay | Check updated_at vs current time |
| Time to Value | < 30 detik | Landing ke insight pertama |

## B. Technical Metrics

| Metric | Target | Alert Threshold |
|--------|--------|-----------------|
| Miner Success Rate | > 95% | < 90% trigger Telegram alert |
| API Error Rate | < 2% | > 5% trigger investigation |
| Cache Hit Rate | > 40% | < 20% review caching strategy |
| Supabase Usage | < 80% free tier | > 70% plan upgrade path |

## C. Product-Market Fit Indicators

| Metric | Target MVP | Target 6 Bulan |
|--------|------------|----------------|
| NPS Score | > 30 | > 50 |
| Organic Referral Rate | > 10% | > 25% |
| Query per User per Day | > 3 | > 5 |
| Return User (7-day) | > 20% | > 40% |
| Comprehension Rate | > 80% | > 90% |

## D. Business Metrics (Post-MVP)

| Metric | Target |
|--------|--------|
| User Retention (7-day) | > 30% |
| Conversion to Premium | > 5% |
| NPS Score | > 40 |

---

# 15. Monitoring & Alerting

## A. Monitoring Stack (Free Tier)

| Tool | Function |
|------|----------|
| Vercel Analytics | Traffic, function duration, errors |
| Supabase Dashboard | Database usage, active connections |
| UptimeRobot | Ping website setiap 5 menit |
| Telegram Bot | Custom alerts dari miner script |

## B. Alert Triggers

| Event | Channel | Priority |
|-------|---------|----------|
| Miner gagal 3x berturut | Telegram | 🔴 HIGH |
| API error rate > 5% | Email | 🟡 MEDIUM |
| Supabase usage > 70% | Email | 🟡 MEDIUM |
| Website down > 5 menit | Telegram + Email | 🔴 HIGH |
| New user signup (post-MVP) | Telegram | 🟢 LOW |

---

# 16. Risk Analysis & Mitigation

## Technical Risks

| Risiko | Dampak | Mitigasi |
|--------|--------|----------|
| Data Source Blocked | Miner gagal, data kosong | Delay acak, Desktop Automation backup |
| Biaya API LLM | Tagihan membengkak | Model murah, caching jawaban |
| Analisa Salah | User rugi | Disclaimer besar: "DYOR" |
| Data source format berubah | Miner gagal | Modular parser, alert cepat |

## Business Risks

| Risiko | Dampak | Mitigasi |
|--------|--------|----------|
| Kompetitor copy fitur | Market share berkurang | First mover advantage, komunitas loyal |
| User salah interpretasi AI | Reputasi rusak | Disclaimer prominent, limit confidence |
| Regulasi OJK tentang AI advice | Platform ditutup | Konsultasi legal, no "rekomendasi" |

---

# 17. Roadmap Implementasi

## Minggu 1-2: MVP Foundation

| Hari | Task |
|------|------|
| 1 | Setup Supabase & Project Next.js |
| 2-3 | Setup Windows VPS, Coding miner.py (target: BBRI) |
| 4-5 | Perluas miner ke 5-10 saham LQ45, Setup Task Scheduler |
| 6-7 | Integrasi Vercel AI SDK, Buat System Prompt "Pak Bandar" |
| 8-9 | Desain UI Chat + Proactive Dashboard (Mobile friendly) |
| 10 | Testing, Tuning prompt, Quick actions & Suggested questions |

## Minggu 3-4: MVP Enhancement

- Edukasi inline dalam respons
- Confidence score
- Basic analytics
- Bandar Battle visualization
- Basic Pattern Recognition

## Bulan 2: Growth Features

- Watchlist + Smart Alert
- Telegram bot
- User feedback loop
- Sector Flow analysis

## Bulan 3: Monetization

- Premium tier launch
- Payment integration (Midtrans/Xendit)
- Referral program
- Historical analysis

## Bulan 4-6: Scale

- Expand ke 100+ saham
- Broker DNA profiling
- Community features
- API access

---

# 18. Future Considerations

## A. Scalability Path

| Aspect | Trigger | Action |
|--------|---------|--------|
| Database | Data > 500MB | Migrate ke Supabase Pro atau self-hosted |
| Compute | AI timeout frequent | Upgrade Vercel ke Pro |
| Multi-tenant | Premium feature | Pisahkan data per user |

## B. Feature Expansion Roadmap

- **v1.1**: Watchlist (5 saham favorit per user)
- **v1.2**: Daily Digest (email rangkuman harian)
- **v1.3**: Telegram Bot integration
- **v2.0**: Premium tier dengan real-time alerts

## C. Data Source Diversification

- Integrasi API resmi IDX (jika tersedia & affordable)
- Partnership dengan data provider (Refinitiv, Bloomberg B-PIPE)
- Community-contributed data (dengan validasi)

---

# 19. Appendix

## A. Broker Classification Reference

| Code | Name | Category | Is Bandar |
|------|------|----------|-----------|
| YP | Mirae Asset Sekuritas | RETAIL | ❌ |
| PD | Mandiri Sekuritas | RETAIL | ❌ |
| ZP | Morgan Stanley | FOREIGN | ✅ |
| BK | BNI Sekuritas | LOCAL_INST | ✅ |
| AK | Kim Eng Sekuritas | FOREIGN | ✅ |
| MG | Maybank Sekuritas | MIXED | ✅ |
| NI | Nikko Sekuritas | RETAIL | ❌ |
| XL | Excel Sekuritas | RETAIL | ❌ |

## B. Key Principles

> **"User tidak perlu pintar bertanya. Platform yang harus pintar menyajikan."**

> **"Kompetitor menyajikan DATA, BandarInsight menyajikan INSIGHT."**

---

**Document Version**: 1.0  
**Last Updated**: 30 Desember 2024  
**Status**: Ready for Development
