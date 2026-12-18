<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="assets/logo-light.png">
  <img alt="Yumlis Fair-Play" src="assets/logo-light.png" width="300">
</picture>

# 🔮 Yumlis — Fair-Play Verifier & Official Registry

**Provably Fair Mystery Seal (`SHA-256`) · Verified Domains · Day-46 `$YUM` Cellar Charter**

[![Play Now](https://img.shields.io/badge/Play_Now-app.yumlis.com-EA580C?style=for-the-badge&logo=safari&logoColor=white)](https://app.yumlis.com)
[![Player Docs](https://img.shields.io/badge/Player_Guide-yumlis%2Fdocs-0284C7?style=for-the-badge)](https://github.com/yumlis/docs)
[![Official Hub](https://img.shields.io/badge/Hub-@yumlieq-0EA5E9?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/yumlieq)

</div>

---

## 1. How the 🔮 Mystery Seal (`Commit-Reveal SHA-256`) Guarantees Fair Rolls

Every Forest Chest (`1–8` egg slots & `1–20` Tree Tiers), Yumli Egg Hatch (`5` Honey Baskets & starting talents), Natural Gift / Talent Reforge, and Wheel spin in **Yumlis** is protected by the cryptographic **Mystery Seal**:

1. **Sealed Before You Roll:** the Kitchen locks a secret `serverSeed` behind its one-way `SHA-256(serverSeed)` fingerprint (`commitHash`). Because `SHA-256` cannot be reversed or collide, the outcome cannot be swapped after you tap.
2. **Zero Modulo Bias Stream:** your action combines `serverSeed` and `requestSeed` into deterministic steps `SHA-256("${serverSeed}:${requestSeed}:${counter}")` using **unbiased 32-bit rejection sampling** (`0%` modulo skew).
3. **Open Verification Anytime:**
   - **In your browser:** open [`index.html`](./index.html) (or via GitHub Pages once enabled: `https://yumlis.github.io/fair-play/`).
   - **In your terminal (Node.js 18+, zero dependencies):**
     ```bash
     node verify-mystery-seal.mjs "yumlis-demo-server-seed-001" "nest-chest-roll-42"
     ```

> **🇷🇺 На русском:** Каждое открытие Лесного Ларца, вылупление Ямлика и вращение колеса защищено криптографической **🔮 Печатью Тайны (`SHA-256`)** без математических перекосов (`0% modulo bias`). Проверить любой раскрытый сид можно прямо в браузере ([`index.html`](./index.html)) или командой `node verify-mystery-seal.mjs` без единой внешней библиотеки.
>
> **🇮🇷 به فارسی:** تمام قرعه‌کشی‌های صندوقچه‌های جنگلی، تولد یاملی‌ها و گردونه‌ها زیر **🔮 مُهر راز (`SHA-256`)** با نمونه‌گیری کاملاً بدون سوگیری انجام می‌شود و هر بازیکن می‌تواند نتیجه را مستقیم در مرورگر ([`index.html`](./index.html)) یا با اسکریپт `verify-mystery-seal.mjs` راستی‌آزمایی کند.

---

## 2. Official Domain & Social Registry

Only the domains and handles listed below are operated by **Yumlis**:

| Channel | Official Verified Address |
| :--- | :--- |
| **Main Website** | [`https://yumlis.com`](https://yumlis.com) |
| **Game Web App (PWA)** | [`https://app.yumlis.com`](https://app.yumlis.com) |
| **Official Telegram Bot** | [`https://t.me/yumlis_bot`](https://t.me/yumlis_bot) (`@yumlis_bot`) |
| **Unified Global Telegram Hub (`EN / RU / فارسی`)** | [`https://t.me/yumlieq`](https://t.me/yumlieq) (`@yumlieq`) |
| **Instagram** | [`https://www.instagram.com/yumlieq`](https://www.instagram.com/yumlieq) (`@yumlieq`) |
| **TikTok** | [`https://www.tiktok.com/@yumlis.com`](https://www.tiktok.com/@yumlis.com) (`@yumlis.com`) |
| **YouTube** | [`https://www.youtube.com/@yumlieq`](https://www.youtube.com/@yumlieq) (`@yumlieq`) |
| **X (Twitter)** | [`https://x.com/yumlieq`](https://x.com/yumlieq) (`@yumlieq`) |
| **GitHub Organization** | [`https://github.com/yumlis`](https://github.com/yumlis) |

---

## 3. Day-46 Grand Kitchen `$YUM` Transparency Charter

- **Network & Launch Date:** Solana (`SPL`), launching **strictly on Day 46** alongside the Grand Kitchen.
- **Hard Fixed Supply:** **`1,000,000,000 $YUM`** (`Mint Authority` and `Freeze Authority` permanently revoked to `None` at initialization — zero additional coins can ever be minted).
- **Grand Chef's Cellar (`50%` / `500,000,000 $YUM`):** dedicated to player rewards; `96%` of coins spent on chef upgrades return to the Cellar while `4%` permanently burn every hour on-chain.
- **Year-1 Fair Play Lock:** `0%` of core team and early partner tokens unlock during the entire first 12 months.

> [!CAUTION]
> **Scam Alert Before Day 46:** Any token contract using the name `YUM` or `YUMLIS` before our official Day 46 deployment announcement in [`@yumlieq`](https://t.me/yumlieq) and in this repository is **100% counterfeit**. The official Solana mint address and Cellar vault address will be published right here on Day 46.
