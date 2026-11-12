# AlphaMind — Project Plan

Status: Draft v1 · Oct 28, 2026 · Owner: Nikhil Kumar

AlphaMind helps people scroll less short-form video. It counts reels and shorts,
shows the damage as a "brain" that degrades, lets friends compete for the lowest
count, and blocks reels after a limit.

Built from scratch. No code, art, text or animations are taken from any other
app. Competitor apps (e.g. BrainPal) are studied only through their public store
listings and reviews.

---

## 1. Goals

| Goal | Measure |
|---|---|
| Accurate counting on Android | Count within ±5% of a manual count over 200 reels, per supported app |
| People actually scroll less | Median daily reel count drops 30%+ by week 2 for active users |
| Retention | 25%+ of installs still active on day 30 |
| Revenue | 3%+ of active users on Pro |

## 2. What is possible on each platform

| Capability | Android | iOS |
|---|---|---|
| Count reels/shorts | Yes — Accessibility Service | **No** — Apple blocks reading other apps |
| Measure time in Instagram/YouTube | Yes | Yes — Screen Time API (DeviceActivity) |
| Block only the reels screen | Yes — overlay when the reels screen opens | **No** — whole app only |
| Block whole apps | Yes | Yes — ManagedSettings "shield" |

**Decision:** Android is the main product (reel counting). iOS ships a
**time-based** version: the brain reacts to minutes spent in chosen apps, and
blocking is whole-app.

## 3. Features

### MVP (Android, first release)
1. **Reel counter** — live count for Instagram Reels and YouTube Shorts.
2. **Brain visual** — brain state changes at set counts (e.g. healthy → tired →
   cracking → fried). Original art, Rive or Lottie animation.
3. **Today / history** — today's count per app, last 7 and 30 days.
4. **Onboarding** — clear explanation of the Accessibility permission (required
   by Google), then the permission prompt.
5. **Daily limit + block** — when the limit is reached, a full-screen block covers
   the reels screen.

### v1.1
6. **Strict lock** — once the limit is hit, no unlock until a timer ends or
   midnight. (Competitor users asked for this back.)
7. **Soft unlock** — optional "earn 5 more reels" task, for people who want it.
8. **Facebook Reels and Snapchat Spotlight** support.

### v1.2 — Social
9. **Accounts** — Google / Apple sign-in.
10. **Friends** — add by code or link.
11. **1-on-1 battles** — daily count side by side, lower wins, streaks.
12. **Group battles** — 3–8 friends on one board. (Competitor users ask for this;
    competitor doesn't have it.)

### Pro (paid)
- Blocking and strict lock, unlimited battles/groups, full history, home-screen
  widget. Counting and brain visual stay free.

### iOS release
- Pick apps (Instagram, YouTube, …) with Apple's picker.
- Brain reacts to **minutes** in those apps.
- Daily time limit → whole-app shield. Strict lock supported.
- Same accounts, friends and battles (battle score = minutes on iOS; mixed
  Android/iOS groups compare minutes).

### Later / maybe
- Weekly report, focus sessions, web dashboard, more apps (TikTok where available).

## 4. How it works (technical)

### Android reel counting
- An `AccessibilityService` limited to target packages
  (`com.instagram.android`, `com.google.android.youtube`, …).
- Listen to scroll and window-change events.
- Detect "user is on the reels/shorts screen" from view IDs and class names.
- Count one reel per vertical page change, with debounce so one swipe = one count.
- **Detection rules live in remote config** (Firebase Remote Config), not in code,
  so a fix ships in minutes when Instagram or YouTube changes their screens.
- All counting is on the device. Only daily totals are uploaded, and only if the
  user turns on battles.

### Android blocking
- When the limit is reached and the reels screen is open: show a full-screen
  overlay (from the accessibility service) and/or send the user Back/Home.

### iOS
- **FamilyControls**: ask permission, let the user pick apps (app gets opaque
  tokens, never names or content).
- **DeviceActivityMonitor** extension: usage thresholds (e.g. every 5 minutes)
  update the brain state and trigger the limit.
- **ManagedSettings**: shield the picked apps when the limit is hit.
- **DeviceActivityReport** extension: shows usage charts inside the app.
- Extensions are written in Swift; share data with the main app via an App Group.

## 5. Tech stack

| Part | Choice | Why |
|---|---|---|
| App UI (both phones) | **Flutter** | One codebase, strong animation support |
| Android counting/blocking | Kotlin, via platform channel | Accessibility needs native code |
| iOS Screen Time | Swift extensions, via platform channel | Apple requires native extensions |
| Brain animation | Rive (or Lottie) | Smooth state changes driven by count |
| Local storage | Drift (SQLite) | Daily counts, history, offline first |
| Backend | **Firebase**: Auth, Firestore, Cloud Functions, Remote Config, Crashlytics | Fast to build, free tier is enough at start |
| Subscriptions | **RevenueCat** | One API for Play and App Store billing |
| Analytics | Firebase Analytics (no content data) | Funnel and retention |

### Data (Firestore)
- `users/{uid}` — name, avatar, platform, settings
- `users/{uid}/days/{yyyy-mm-dd}` — total count, per-app counts, minutes
- `friendships/{id}` — two user ids, status
- `groups/{id}` — members, created by, battle rules
- `battles/{id}/days/{date}` — scores, winner (written by a Cloud Function)

## 6. Store rules, privacy and legal

| Item | What to do | When |
|---|---|---|
| Apple Family Controls entitlement | Request from Apple. Approval can take weeks | **Week 1** |
| Google Accessibility declaration | Play Console form + video of the feature + in-app disclosure screen | Before first Play release |
| Google closed test | New personal developer accounts need **12+ testers for 14 days** before production | Week 12–14 |
| Privacy policy + data safety form | Say clearly: no screen content leaves the phone, only daily totals | Before release |
| Name and brand | Check "AlphaMind" is free (trademark search, store search, domain) | Week 1 |
| Clean-room rule | No decompiling competitor apps; original art and text only | Always |

## 7. Timeline

Assumes **one full-time developer**. Part-time roughly doubles it.

| Weeks | Phase | Done when |
|---|---|---|
| 1 | Setup: accounts, Apple entitlement request, name check, Flutter project, design basics | Project runs on both phones |
| 2–3 | **Spike: Android counting** on Instagram + YouTube | ±5% accuracy over 200 reels on 2 phones |
| 4–5 | Counter MVP: service, local storage, today/history screens, onboarding | Counts survive restarts; disclosure screen done |
| 6–7 | Brain visual + polish | Brain changes state live with count |
| 8–9 | Limits, blocking, strict lock | Block appears within 1 s of limit |
| 10–11 | Accounts, friends, 1-on-1 and group battles | 4 test users see one shared board |
| 12 | Pro + RevenueCat, crash reporting, closed test starts | Purchase works in Play test track |
| 13–16 | **iOS version** (Screen Time) | Time limit + shield work on 2 iPhones |
| 17–18 | Store reviews, fixes, launch | Live on Play Store and App Store |

**About 4–4.5 months to both stores.** Android could go live around week 14 while
iOS is built.

## 8. Costs (approximate)

| Item | Cost |
|---|---|
| Google Play developer account | US$25 once |
| Apple Developer Program | US$99 per year |
| Firebase | Free tier at start; low cost to a few thousand users |
| RevenueCat | Free until a monthly revenue threshold |
| Test phones | 2 Android (different brands) + 1–2 iPhones |
| Design / animation (optional) | Freelancer for brain art |

## 9. Risks

| Risk | Impact | Plan |
|---|---|---|
| Instagram/YouTube change their screens | Counting breaks | Remote-config rules, daily automated check, fast hot-fix |
| Google rejects Accessibility use | No Play release | Narrow use to stated feature, clear disclosure, demo video |
| Apple delays or refuses entitlement | No iOS blocking | Request in week 1; fallback iOS app with manual logging + battles |
| Phone makers kill background services (Xiaomi, Oppo, Vivo) | Missed counts | "Disable battery optimisation" guide in onboarding, health check |
| Cheating in battles | Unfair boards | Server-side sanity checks; mark rooted/modified devices |
| Copying claims | Legal/takedown | Clean-room rule, original name/art, keep design history |

## 10. Decisions needed

1. Full-time or part-time build? (changes the timeline)
2. Is "AlphaMind" the final name? (trademark check)
3. Pro price and free-tier limits.
4. Build brain art in-house or hire a designer?
5. Launch Android first, or wait and launch both together?

---

## 11. What people pay for in similar apps (research, Oct 28, 2026)

Sources are store listings, vendor blogs and reviews. Treat them as directional, not proof.
Prices come from competitors' own marketing; check them before copying any.

### What competitors charge for
| Feature | Seen in | Note |
|---|---|---|
| Block only Reels/Shorts, keep DMs and search | Dull, AppBlock | Instagram has no setting to turn Reels off, so this is a real gap |
| Friction instead of a hard wall (a breathing pause before the app opens, then a "kick out" after N minutes) | one sec | Users like the idea but complain about the paywall (free tier = 1 app) |
| Strict mode: apps lock when the limit is hit | YourHour, Opal | BrainPal reviewers also asked for a timer lock that can't be undone |
| Daily / weekly / monthly reports, PDF and spreadsheet export | YourHour | |
| "Videos avoided", late-night usage, bypass counts | ScrollBlock | |
| Daily allowances and blackout windows (e.g. bedtime) | several | |
| "You've been scrolling a while" pop-up | ScrollGuard | |

Price points seen: about US$14.99/year with a 7-day trial (Dull) and US$99.99/year (Opal, per a competitor's roundup).
Free, open-source blockers exist (Nudge, Scrolless), so AlphaMind's free tier has to be good.

### Onboarding research
- Ask about the current habit just before asking for a goal, so the goal sits close to reality (The Decision Lab). Done in AlphaMind.
- Unrealistic goals at onboarding cause guilt. Offer a "change my goal" option. Done.
- A vendor case study (Fabulous) reports 2x return rate with a personalised first run. Directional only.

### Ideas for AlphaMind: one tap, easy to understand
| # | Idea | Free or Pro | Why it could sell |
|---|---|---|---|
| 1 | **Reel Brake**: at the daily goal, a gentle full-screen pause with a 10-second breath, then "I'm done" or "5 more reels" | Free basic, Pro custom | Friction beats a wall; easy to explain |
| 2 | **Strict lock**: no override until the timer ends or midnight | Pro | Exactly what BrainPal reviewers asked for |
| 3 | **Bedtime mode**: one switch, reels blocked 11pm to 6am | Pro | Matches the "it hurts my sleep" answer |
| 4 | **Weekly report card**: "You saved about 3 h 20 min this week" (reels x 24 s) | Free summary, Pro history/export | Turns counts into time, which people feel |
| 5 | **Streaks**: days under goal in a row, with brain celebrations | Free | Retention |
| 6 | **Scroll nudge**: "20 in a row! Take a breath" bubble | Free | Cheap, cute, on-brand |
| 7 | **Quick Settings tile**: "Pause reels for 30 min" | Pro | One tap from anywhere |
| 8 | **Friends / group challenges** | Pro | Needs internet. Would break the "nothing leaves your phone" promise, so ship only as a separate, clearly opt-in feature and update every privacy line |

Suggested model: keep the counter, badge, widget and one goal free. Charge for blocking, strict lock, bedtime mode, history and export.
Offer monthly, yearly and one-time options with a 7-day trial. Test prices; do not copy competitors blindly.

---

## 12. How BrainPal earns, and how AlphaMind can (analysis of 37 screenshots, Oct 28, 2026)

Source: the user's own screenshots of BrainPal's first run, taken 1:14 to 1:18 PM. They show one flow of about 4 minutes from install to the payment screen.
This is a study of the *method*. Do not copy BrainPal's artwork, text, mascot or exact screens.

### The funnel, step by step
| # | Screen | Job it does |
|---|---|---|
| 1 | "See your reels count" + Get Started | One clear promise |
| 2 | Notification and "display over other apps" permissions, "Why should I give this permission?" link | Gets the permissions while the user is keen |
| 3 | Mascot: "Hi, I'm BrainPal" | Makes the app feel like a friend |
| 4 | "Can you name the last 3 reels you watched?" | Makes the user notice they don't remember |
| 5 | "How much time do you spend on Reels/Shorts daily?" (1-3, 3-5, 5-7, 7+ hours) | Collects the number used on the next screens |
| 6 | Four warning slides: "brain jumps every 29 seconds", "late-night reels push sleep back", "121 days a year inside reels (from your answer: 8 hours a day)", "opened to relax, closed more tired?" | Builds worry using the user's own answer |
| 7 | "What is your monthly salary?" then "3,65,000 reels a year", "56 hours a week", "Rs 3,60,000 of your time, every year", button "Win back my time" | Turns time into money, so the price looks small |
| 8 | "How many reels a day feels okay?" (25/50/100/150) | The user commits to a goal themselves |
| 9 | "Reading your answers" animation, then "Your plan by 27 Nov" with a falling curve from 1000 to 50 | Feels personal, and has a finish date |
| 10 | Three gift boxes (10%, 40%, 70% off) | Feels like a win; ends on 70% |
| 11 | Paywall: "50 reels a day by 27 Nov", 70% ticket, 3-hour countdown, five-star reviews with real numbers, before/after picture, "reels blocked from TikTok, YouTube, Instagram, Snapchat, Facebook" | Pushes the user to pay |
| 12 | Plans: Yearly Rs 25/month (Rs 999 struck out, Rs 299 a year) next to Monthly Rs 99/month; "Pay using GPay"; "Billed annually, cancel anytime" | Makes the yearly plan look cheap |
| 13 | Close button opens "Before you go": bar of Rs 3,60,000 vs Rs 299, "less than Rs 1 a day"; memory test "remember your last reel? the one before it?"; "Keep my 70% gift" / "Not now" | Second chance to pay |
| 14 | UPI AutoPay mandate, first payment Rs 299, yearly, limit Rs 299, via Razorpay | Payment in two taps |

### Why it earns (the parts worth learning from)
1. **Questions that serve the sale.** Every answer comes back later: "8 hours a day", "50 reels a day by 27 Nov". By the paywall the user has argued the case for paying themselves.
2. **A personal plan with a date.** It is the product, not an ad.
3. **Price anchoring.** A struck-out price, a Rs 99 monthly next to a Rs 25 "per month" yearly plan, and "less than Rs 1 a day".
4. **Local payment.** UPI AutoPay removes the card form, which matters in India.
5. **Social proof with numbers.** "I went from 53 scrolls to 0".
6. **Paying unlocks the strong feature**: blocking reels, not counting them.

### What not to copy
| BrainPal does | Problem | AlphaMind instead |
|---|---|---|
| Countdown timer on a discount (could not tell from screenshots whether it is real) | A fake deadline is a deceptive tactic. Google bans deceptive subscription offers and requires clear terms | Show a countdown only for a real offer with a real end date |
| "Rs 3,60,000 of your time" from a salary guess | An invented number; asking for income feels invasive | "About 121 days a year" is plain maths from the user's own hours; no salary question |
| Shock claims ("brain jumps every 29 seconds", "1,000 new reels a day") | Could not verify them | Only claim what we can source or compute from the user's own data |
| Guilt quiz when the user tries to close the paywall | Pressure; hurts reviews | One polite "Maybe later" that keeps the free app fully working |
| Gift boxes | Looks like a game of chance but may always end on 70% | A plain, honest launch offer |

### AlphaMind's earning model (proposal)
- **Free forever:** counter, floating badge, widget, one daily goal, mood brain, tutorial.
- **Pro:** Reel Brake, strict lock, bedtime mode, history and weekly report, export. Trial first.
- **Plans to test:** yearly (default), monthly, one-time lifetime. A privacy-first app suits a lifetime option.
  BrainPal's India prices (Rs 299 a year, Rs 99 a month) are the reference. Test Rs 199-299 a year, Rs 49-99 a month and Rs 599-799 lifetime. These are guesses to test, not facts.
- **Regional pricing:** set prices per country in Play Console.
- **Paywall shows after the personal plan screen**, with a close button that always works.

### Money maths (illustration only)
Benchmarks (RevenueCat 2026, all app categories): download-to-paid about 2.1% for freemium and 10.7% for hard-paywall apps; about 27-28% of yearly subscribers renew after one year.
Example, 10,000 installs in a month at Rs 299 a year, before Google's fee (about 15% on subscriptions; check current terms):
- Freemium at 2.1%: 210 payers, about Rs 62,800 a year.
- Hard paywall at 10.7%: 1,070 payers, about Rs 3,19,900 a year.
These are medians across many app types, not a forecast for AlphaMind. A hard paywall earns more per install but loses free users, reviews and word of mouth, and BrainPal itself is 4.5 stars with a free counter.

### Open questions and risks
- **Privacy promise vs payments.** The tutorial says "no internet access". A paid app needs billing. Google Play Billing itself talks to the Play Store app, so it may not need the INTERNET permission; confirm when building. Tools like RevenueCat and analytics DO need internet, so using them means changing every privacy line. Decide before building.
- **In-app payments in India.** BrainPal takes UPI AutoPay through Razorpay. Google added UPI AutoPay to Play in Nov 2022 and paused enforcing Play Billing in India for a while. I could not confirm the current rule. Check Play Console Policy Center before using anything other than Play Billing.
- **Countdown rules.** Google's 2020 subscription policy demands clear price, billing cycle, trial length and how to cancel. I did not find wording on timers specifically.
- **Measuring.** Without analytics, the only numbers are Play Console installs and subscriptions.

### Build order if approved
1. Onboarding v2: honest "your numbers" slides built from the user's own hours.
2. Personal plan screen: a weekly step-down from today's habit to the goal, with a finish date.
3. Pro features: Reel Brake, strict lock, bedtime mode (section 11).
4. Paywall with trial, yearly/monthly/lifetime, restore purchases, clear terms.
5. Play Billing, then a closed test for the 14-day Google requirement.

---

## 13. Payments, analytics and Meta ads (decided Oct 28, 2026)

Decisions: audience = everyone with a reels habit; India prices only (Rs 199 a year, Rs 49 a month, Rs 599 lifetime, 7-day trial on the two subscriptions);
soft paywall with a free tier; Google Play Billing through RevenueCat; Firebase Analytics; Android first, current look.

### What is built (in `spike-android`)
| Screen | Where | Status |
|---|---|---|
| 1. Hours question + "your numbers" slides (29 seconds, days a year, win back half) | `OnboardingActivity`, `UsageMath` | Works. 8 hours a day gives 121 days a year |
| 2. Personal plan: weekly step-down and a finish date | `OnboardingActivity`, `PlanBuilder` | Works |
| 3. Soft paywall: trial, yearly, monthly, lifetime, India prices | `PaywallActivity`, `IndiaPricing` | Screen works. Buying is NOT connected yet |
Plug-in points: `Billing.kt` (payments), `Analytics.kt` (events). Both are placeholders that charge and send nothing.

### How a payment will work
1. The user taps "Start 7-day free trial". The app asks RevenueCat to buy the chosen package.
2. RevenueCat opens **Google Play's own purchase sheet**. The user pays there (UPI, card or Play balance). The app never sees card or UPI details.
3. Google charges the user and keeps its fee. Google's fee on subscriptions is commonly 15%; confirm current terms in Play Console.
4. Google tells RevenueCat. RevenueCat checks the receipt on its server and tells the app "this person has Pro" (an "entitlement").
5. The app unlocks Pro. "Restore purchases" asks RevenueCat the same question on a new phone.
6. Trial: set up as a free-trial offer on the subscription in Play Console. The user is charged only if they do not cancel in Google Play before day 7.
7. Lifetime: a one-time product, no trial, no renewal.

Why RevenueCat: it handles trials, restore, lifetime and receipt checks, and shows revenue and trial-to-paid numbers, so you do not run your own server.
The price shown on the paywall must come from Google Play once billing is live, so the screen can never disagree with the charge.

### Steps on your side (I cannot do these: they need your accounts, bank and tax details)
1. Google Play Console developer account and a payments (merchant) profile.
2. Create three products with these IDs: `alphamind_pro_yearly`, `alphamind_pro_monthly` (subscriptions, each with a 7-day free-trial offer) and `alphamind_pro_lifetime` (one-time).
3. RevenueCat account: connect Google Play credentials, create an entitlement `pro`, and an offering with the three packages. Copy the **public** Android API key.
4. Firebase project for the app, then download `google-services.json`.
5. Add test users ("license testers") in Play Console so you can buy without being charged.
6. Give me the keys and file. I then add the SDKs, write the RevenueCat gateway, forward events to Firebase, and add the internet permission.

### Analytics (how it fits with payments)
- **Firebase Analytics** answers "where do people drop off". Events already in the code (no counts, no app names, no exact hours; hours are sent as a bucket like `2_to_4`):
  `onboarding_page`, `hours_answered`, `reason_answered`, `numbers_viewed`, `goal_picked`, `plan_viewed`, `paywall_viewed`, `paywall_plan_selected`, `paywall_cta`, `paywall_dismissed`, `paywall_restore`, `onboarding_done`.
- **RevenueCat** answers "who paid, and how much". It is the source of truth for trials, conversions and renewals.
- Together: Firebase shows the funnel up to the paywall; RevenueCat shows what happens after. RevenueCat has a Firebase integration for purchase events (check its docs for the current setup).
- The privacy text in the app already says "online only to take payments and count anonymous steps". Keep it true: never send reel counts, answers or app names.
- Before release: a public privacy policy page, the Play "Data safety" form listing analytics and purchase data, and a check against India's data-protection law (DPDP Act 2023).

### Meta ads later (Facebook and Instagram ads)
How it works:
1. You run an **App promotion** campaign in Meta Ads Manager. People tap the ad and land on your Play Store page.
2. They install. Google's **Install Referrer** tells the app which ad brought them. A Meta SDK in the app (or an attribution partner such as AppsFlyer or Adjust) reports install and purchase events back to Meta.
3. First optimise for installs. After enough trial-start and purchase events, switch Meta to optimise for those. Meta needs a steady flow of events (commonly about 50 a week) to learn.
4. RevenueCat can forward purchase events to Meta, so you may not need a separate attribution partner. Check its docs.
What to prepare now: use standard event names (`StartTrial`, `Subscribe`, `Purchase`), keep the Install Referrer on, and update the privacy policy and Data safety form, because a Meta SDK shares data with Meta.
Ad rules to respect: Meta wants claims you can back up ("your brain jumps every 29 seconds" needs a source on file) and does not allow ads that imply you know a person's health condition (avoid "Are you addicted?").

**Break-even maths, the key number:** an install is worth about *conversion x price x 85%* in the first year.
- Soft paywall at about 2.1% paying: 0.021 x Rs 199 x 0.85 = about Rs 3.55 per install.
- Hard paywall at about 10.7%: about Rs 18 per install.
- So with a soft paywall, an ad install must cost less than about Rs 3.5 to pay back in year one, before renewals.
I did not find a verified figure for what installs cost in India; check Meta's estimate in Ads Manager. If installs cost more than this, either lift conversion (better trial offer, lifetime, price tests) or rely on organic growth and word of mouth.
(2.1% and 10.7% are RevenueCat 2026 medians across all app types, not forecasts for AlphaMind.)

### Open items
- **Pro features on the paywall are marked "soon"**: Reel Brake, strict lock, bedtime mode, weekly report. None is built. Do not switch on real purchases until at least one ships.
- Prices on screen are fixed text for now; switch to Play's prices when billing goes live.
- The "29 seconds" line is used as you asked. Keep your source for it (Play review and Meta ads can ask for support).
- Not tested: a real purchase, a real trial, Restore, or any screen on a small phone or in large-font settings.

---

## 14. Connect payments: what is done and what you do next (Oct 28, 2026)

### Done in code (`spike-android`)
- `RevenueCatBilling.kt`: buys Yearly, Monthly or Lifetime through RevenueCat (SDK 10.30.0), restores purchases, and reads the `pro` entitlement. It sets `isPro` only when RevenueCat says the entitlement is active.
- `AlphaMindApp.kt`: switches it on only if a key is present in `local.properties` (`revenuecat.apiKey=goog_...`). **With no key, the app keeps the stand-in and cannot charge anyone.** The shipped build has an empty key.
- Checked: with a dummy key, the app reached RevenueCat's servers, got "Invalid API Key" and showed the message "Couldn't load the plans". So the wiring runs end to end. A real purchase has NOT been tested: that needs your accounts.
- Permissions in the app now: internet, network state, and Google Play billing. I removed the advertising-ID permission the library adds, because AlphaMind shows no ads.
- Reel Brake is built (see below). In a debug build all Pro features are open for testing. In a release build they need a purchase, so test the lock with a release build.

### App ID (decided Oct 28, 2026)
The permanent app ID is **`com.alphamind.app`**. Play does not let you change it after the first upload, so use exactly this when you create the app in Play Console and in RevenueCat.
The code, tests and build were renamed and rebuilt: 47 of 47 tests pass, and the app runs under the new ID on the emulator.
Note: Android treats it as a new app. The old `com.alphamind.spike` build on a phone is a separate app with separate data and should be uninstalled.

### Your steps, in order
**A. Google Play Console**
1. Create a developer account (a one-time fee of about US$25) and verify your identity. Set up the payments profile (bank account and tax details as asked).
2. Create the app "AlphaMind" with the app ID `com.alphamind.app`.
3. Upload a signed build to the **internal testing** track. Play needs a build that contains the billing permission before it lets you create products. I can prepare the signed build.
4. Create the products with exactly these IDs:
   - Subscriptions: `alphamind_pro_yearly` (base plan: yearly, Rs 199, with a 7-day free-trial offer) and `alphamind_pro_monthly` (base plan: monthly, Rs 49, with a 7-day free-trial offer).
   - One-time product: `alphamind_pro_lifetime` (Rs 599).
5. Settings, License testing: add the Google accounts of anyone who will test. Testers can buy without being charged.
6. Create a Google Cloud service account with permission to read orders and subscriptions, and download its JSON key. RevenueCat needs it. It can take up to a day to start working.

**B. RevenueCat**
1. Create a project. Add an Android app with the app ID `com.alphamind.app`. Upload the service-account JSON from A6.
2. Add the three products above.
3. Create the entitlement named exactly `pro` and attach all three products.
4. Create an offering (set as current) with three packages: Annual (yearly), Monthly (monthly), Lifetime (lifetime).
5. Copy the **public** Android SDK key (starts with `goog_`). Paste it into `spike-android/local.properties` after `revenuecat.apiKey=` and rebuild. It is a public key, but do not paste it into chat or commit it.

**C. Test with real Google Play**
1. Install the build from the internal test link on a phone signed in with a license-tester account.
2. Tap the trial button. Google's sheet should open and say it is a test purchase. Check that Pro unlocks, then try "Restore purchases" after reinstalling.

**D. Before you go public**
- A privacy policy on a public web page.
- The Play "Data safety" form (purchase data now; analytics later).
- Google's rule for new personal developer accounts: a closed test with at least 12 testers for 14 days before production.

### Not done yet
- Firebase Analytics: waits for your Firebase project and `google-services.json`. Events are already named in the code.
- Real prices from Google Play on the paywall (they are fixed text for now). I switch them once products exist.
