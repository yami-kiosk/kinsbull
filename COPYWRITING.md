# KINSBULL — Landing Page Copywriting & Design Guide

> Web3 Idle Game | Launched on Pump.fun | Crypto Degen Style

---

## Brand Identity

| Element | Value |
|---------|-------|
| **Game Name** | KINSBULL |
| **Ticker** | $KINB |
| **Genre** | Idle Game (Web3) |
| **Launch Platform** | Pump.fun (Solana) |
| **Tone** | Hype, degen, energetic, confident — mix English crypto slang + approachable language |
| **Tagline (Primary)** | Stack Bulls. Earn $KINB. Touch Grass Never. |
| **Tagline (Alt options)** | AFK Your Way to Generational Wealth / The Bull Run Never Sleeps / Idle Hands, Fat Bags |

---

## Color Palette & Design Direction

### Primary Colors

```
Background Deep:    #0A0A0F   (near-black, slight blue tint)
Card Background:    #12121A   (dark panel)
Neon Green:         #39FF14   (CTA, highlights, "money/go" signal)
Neon Cyan:          #00F0FF   (CA address, links, accents)
Neon Purple:        #BF5AF2   (secondary accent, roadmap phase 3)
Gold:               #FFD700   (premium/rare items, optional highlights)
Text Primary:       #F0F0F5
Text Muted:         #8888A0
Border:             #2A2A3A
```

### Typography

| Usage | Font | Weight |
|-------|------|--------|
| Headlines / UI | **Space Grotesk** | 700 |
| Body | **Space Grotesk** | 400–600 |
| CA / Code / Stats | **JetBrains Mono** | 500–700 |

### Visual Style Notes for Developer

- **Dark mode only** — no light theme
- Subtle **scanline overlay** on body for retro-degen feel
- **Blurred glow orbs** (green + purple) as fixed background elements
- **Gradient text** on hero title: green → cyan → purple (`135deg`)
- Cards: dark bg + 1px border, hover = border color shift to accent
- Buttons: gradient fill (green→cyan), glow shadow on hover
- Badge/pill elements with pulsing border animation for "LIVE" status
- Phase cards: colored top border strip (green / cyan / purple per phase)
- Mobile-first responsive, hide nav links on mobile, keep CTA visible

---

## Section-by-Section Copy

### 1. HERO SECTION

**Badge:** `🚀 LIVE ON PUMP.FUN`

**Headline:** `KINSBULL` (KINS in gradient, BULL in white)

**Tagline:** Stack Bulls. Earn $KINB. Touch Grass Never.

**Sub-tagline:** The most degen idle game on Solana — AFK your way to generational wealth.

**Primary CTA:** 🎮 Play Now / Connect Wallet

**Secondary CTA:** Buy $KINB on Pump.fun

**Contract Address Label:** CA

**CA Placeholder:** `KINBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

**Copy Button:** COPY → COPIED! (on success)

---

### 2. SOCIAL & CHART LINKS

**Section Label:** JOIN THE HERD — LINKS

| Platform | Label | URL Placeholder |
|----------|-------|-----------------|
| X (Twitter) | X / Twitter | `https://x.com/kinsbull` |
| Telegram | Telegram | `https://t.me/kinsbull` |
| Dexscreener | Dexscreener | `https://dexscreener.com/solana/[CA]` |
| Pump.fun | Pump.fun | `https://pump.fun/coin/[CA]` |

---

### 3. ABOUT THE GAME

**Label:** // ABOUT THE GAME

**Headline:** AFK Like a Boss. Bull Run While You Sleep.

**Body:**
> KINSBULL is a Web3 idle game where you build your bull empire, stack $KINB passively, and compete on the leaderboard — all without lifting a finger. Connect wallet, deploy bulls, upgrade your farm, and watch your bags grow 24/7. No skill required. Pure degen energy.

**Feature Cards:**

| Icon | Title | Copy |
|------|-------|------|
| 🐂 | Deploy Your Bulls | Connect wallet, mint your first bull, and start generating $KINB automatically. The more bulls you stack, the faster you earn. |
| ⚡ | Upgrade & Multiply | Spend $KINB to upgrade your bull farm — faster production, rare bull breeds, and multiplier boosts that compound while you sleep. |
| 🏆 | Climb the Herd Leaderboard | Compete with other degens for top spots. Weekly rewards for the biggest bull stacks. WAGMI or NGMI — your farm decides. |
| 💤 | True Idle Gameplay | Close the tab. Go touch grass (optional). Your bulls keep grinding. Come back to a fat bag of $KINB waiting for you. |

---

### 4. TOKENOMICS

**Label:** // TOKENOMICS

**Headline:** $KINB — The Bull Fuel

**Body:**
> Fair launch on Pump.fun. No presale. No team allocation. 100% community-driven. Zero tax. Zero BS. Just pure bull run energy.

**Stats Grid:**

| Stat | Value | Label |
|------|-------|-------|
| Total Supply | 1B | TOTAL SUPPLY |
| Tax | 0/0 | BUY / SELL TAX |
| LP | 100% | LP BURNED |
| Team | 0% | TEAM ALLOCATION |

**Token Utility:**

1. **In-Game Currency** — Buy bulls, upgrades, and rare items in the idle game.
2. **Staking Rewards** — Stake $KINB to boost your idle earnings multiplier.
3. **Leaderboard Prizes** — Top players earn $KINB rewards every week.
4. **NFT Bull Breeds** — Mint exclusive bull NFTs with $KINB for max yield.
5. **Governance** — Holders vote on new features, events, and game updates.
6. **Referral Rewards** — Invite degens, earn % of their idle production forever.

---

### 5. ROADMAP (3 Phases)

**Label:** // ROADMAP

**Headline:** The Bull Run Plan

**Body:** We don't do roadmaps that never ship. Three phases. All gas, no brakes.

#### Phase 01 — 🚀 Launch & Pump `[LIVE NOW]`
- Fair launch on Pump.fun
- LP burned & contract renounced
- Website & socials live
- Community Telegram & X raids
- Dexscreener & DEXTools listing
- 1,000+ holders milestone

#### Phase 02 — 📢 Marketing Blitz `[IN PROGRESS]`
- KOL & influencer partnerships
- Meme contest with $KINB prizes
- CoinGecko & CMC application
- Cross-community collabs
- Idle game beta teaser & waitlist
- 10,000+ holders target

#### Phase 03 — 🎮 Game Release `[Q3 2026]`
- KINSBULL idle game v1.0 launch
- Wallet connect & on-chain earnings
- NFT bull breeds mint event
- Staking & multiplier system
- Leaderboard & weekly tournaments
- Mobile-friendly PWA version

---

### 6. FOOTER

**Tagline:** Stack Bulls. Earn $KINB. Send it. 🐂🚀

**Disclaimer:**
> $KINB is a memecoin with no intrinsic value or expectation of financial return. This is not financial advice. DYOR. Only invest what you can afford to lose. The game is for entertainment purposes. WAGMI responsibly.

---

## Developer Integration Checklist

- [ ] Replace CA placeholder with real contract address
- [ ] Update all social/chart URLs with live links
- [ ] Integrate Solana wallet adapter (Phantom, Solflare) for "Connect Wallet"
- [ ] Link "Play Now" to game URL when ready
- [ ] Add favicon (bull emoji or custom logo)
- [ ] Add Open Graph meta tags for X/Telegram link previews
- [ ] Optional: add live price ticker from Dexscreener API
- [ ] Optional: holder count from Solana RPC
- [ ] Deploy to Vercel/Netlify/IPFS for decentralization cred

---

## Optional Enhancements

- **Marquee ticker** at top: `$KINB +420% | 1,337 HOLDERS | MC: $XXX`
- **Sound toggle** with subtle bull moo on CTA click (degen easter egg)
- **Particle.js** or CSS floating $KINB symbols in hero
- **Countdown timer** for game beta launch (Phase 3 hype)
- **"As Seen On"** bar with Pump.fun, Dexscreener logos
