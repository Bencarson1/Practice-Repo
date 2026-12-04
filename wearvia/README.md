# NebedaHub

NebedaHub is bespoke and ready-to-wear fashion in four apps — like Uber and Uber Driver. They share one Supabase database and one set of logins underneath, but each has its own address, sign-in page, sign-up, look, home screen and installable app:

| App | Address | For | Sign-up |
|---|---|---|---|
| **NebedaHub** | `https://nebedahub.com/` | Customers: find tailors, order, chat, pay, track, buy fabric | *Create an account* |
| **NebedaHub Business** | `https://nebedahub.com/business/` | Tailors, designers and their staff: the Business dashboard | *Join as a tailor or designer* (waits for the admin's approval), or *I work for a tailor* for staff |
| **NebedaHub Sellers** | `https://nebedahub.com/sellers/` (old `/sell/` links still work) | Fabric sellers: apply, add fabrics, confirm and dispatch orders | *Open your fabric shop*, then the seller application (waits for admin approval) |
| **NebedaHub Admin** | `https://nebedahub.com/admin/` | Only the NebedaHub admin: approvals, tailors, sellers, customers, orders | None — admins are made in Supabase |

The same email can be used in more than one app, and each app keeps its own sign-in (signing in to NebedaHub doesn't sign you in to NebedaHub Business). If someone signs in to an app their account isn't for, they get a friendly message instead of the wrong screens — for example *"This account isn't a tailor yet. Join as a tailor"* in NebedaHub Business, *"This account isn't a fabric seller yet. Apply to sell"* in NebedaHub Sellers, *"This account isn't a NebedaHub admin"* with links to the other apps, or, for a tailor opening the customer app, *Open NebedaHub Business* or *Order outfits with this account too*.

- **Customers** design an outfit, see a design concept, save their measurements, choose a fabric and send it all to the tailor. They chat with Nebeda Threads in the app to agree how many yards they need, accept the tailor's quote, pay a deposit, track production and leave a review.
- **Fabric sellers** run a market stall of fabrics: photos, prices, stock, and the orders that use their fabric.
- **Tailors and designers** each run their own Business dashboard in NebedaHub Business: their quote requests, chats, orders, production, tailor team, prices, payments, weddings, ready-to-wear, deliveries and invoices. They only ever see their own.
- **Customers find tailors near them** (📍 *Find tailors near me*): by their location or by country, city and postcode, filtered by distance, speciality, delivery, custom tailoring and rating. Each tailor has a public page with their portfolio and reviews, and *Request a quote* sends the order to that tailor.

The first shop on NebedaHub is **Nebeda Threads** (Gillingham, Kent) — designer number one. New tailors join in NebedaHub Business and appear once the admin approves them in NebedaHub Admin. Customers press **Start an Order** and pick their tailor first (Find tailors near me → a tailor → *Request a quote*). NebedaHub works worldwide: every tailor and fabric seller has their own currency (see [Worldwide](#worldwide-currencies-yards-or-metres-phones-and-dates)); everything from before is in **£ (GBP)**.

It's plain HTML, CSS and JavaScript. There is nothing to install and no build step.
The look and the customer order flow come from `wearvia-prototype.html`; the full plan is in [`WEARVIA-SPEC.md`](../WEARVIA-SPEC.md).

## How to run it

### Option 1: Open the file (easiest)

1. Download or clone this repository.
2. Open the `wearvia` folder.
3. Double-click `index.html`. It opens in your web browser.

### Option 2: Run a small local web server

```bash
cd wearvia
python3 -m http.server 8000
```

Then go to <http://localhost:8000> (customers), <http://localhost:8000/business/>, <http://localhost:8000/sellers/> or <http://localhost:8000/admin/>. Press `Ctrl + C` in the terminal to stop the server.

The app opens on a **Sign in** page. To look around without an account, press **Try the demo** (or open the page with `?demo=1` on the end of the address, e.g. `index.html?demo=1`). The demo uses sample data kept in that browser only — nothing is sent to Supabase, so it's safe to show anyone.

Each app is opened at its own address (there's no switch between them). The demo is turned on separately in each app, but they all share the same sample data in that browser — so a tailor you create in NebedaHub Business appears in NebedaHub Admin → Tailors to approve. In the demo, *Dashboard for* at the top of the Business dashboard switches between tailors, so you can see that each one only sees their own customers and orders.

**Old links still work.** Links from before the split go to the right app: `#/biz/…` → `/business/#/…`, `#/seller/…` → `/sellers/#/…`, `/sell/…` → `/sellers/…`, `#/for-tailors` → `/business/#/welcome`, `#/joinTailor` → `/business/#/join` (`js/apps.js`), and old `/wearvia/…` addresses go to their new ones (`scripts/old-address-redirects.mjs`).

## Tailors near me

- **Customers:** Home → **📍 Find tailors near me** → *Use my current location* (the browser asks permission), or search by country, city and postcode/area. Results show the distance (miles in the UK and US, km elsewhere — switchable), specialities and rating, nearest first or best rated. Filters: distance (5, 10, 25, 50), specialities, delivery, custom tailoring, minimum rating. With nothing found it offers to widen the distance or clear filters. Anyone can search without an account; requesting a quote asks them to sign in.
- **A tailor's page:** logo, description, specialities, rating and reviews, portfolio, delivery / custom badges, their area (or full address if they show it) and the distance. **Request a quote** starts the usual order (design, style photos, measurements, fabric, *Send to tailor*) for that tailor, and the request and chat go to their dashboard.
- **Joining:** NebedaHub Business (`/business/`) → *Join as a tailor or designer* (business name, country, city). Someone who already has a NebedaHub account signs in there and uses *Create your tailor profile*. They land on **Business → My profile**: logo, description, specialities, delivery, custom orders, country, city, postcode, full address and *Show my exact address*, and portfolio photos. Saving looks up the map position from the postcode (UK: postcodes.io; elsewhere: OpenStreetMap Nominatim, one request at a time, cached, credited) — or *Use my current location*. They start with the default price list, which they change in Business → Prices.
- **Approving:** the admin sees **NebedaHub Admin → Tailors**: approve, hide (with a note the tailor sees) or put back; and **Admin → Specialities** to add specialities. Until approved, a tailor can set everything up but customers can't find them or send them requests.
- **Privacy:** a tailor who doesn't show their exact address is placed about 1 km from it and shown with only their postcode district (e.g. "SE15"); their exact address, postcode and position are never sent to anyone but them and the admin.
- **Demo:** sample tailors in London, Manchester, Lagos and Abuja, marked *(demo)*, plus one waiting for approval. They only exist in the demo — never in the real database.

## Style ideas and the ID verified badge

- **Style ideas** (Home → *Style ideas*, or `#/styles`): every approved tailor's portfolio photos in one feed, newest first, filtered by outfit (Agbada, Kaftan, Senator …). Anyone can browse. **Make me this** copies the photo into the customer's order as their style photo, adds a note (*"I'd like this style from … 's work"*) and starts a quote request with the tailor who made it. Tailors fill it simply by adding photos to *Business → My profile → Portfolio*.
- **✓ ID verified**: approved tailors who sent their ID and proof of address (in *Join as a tailor*) get a green badge on search results, their page and in Style ideas, with a line on their page: *NebedaHub has checked … 's ID and proof of address*. Only the tailor's id goes out (`wearvia_verified_tailor_ids()`), never the files. A tailor approved before verification existed gets the badge once they upload both.
- Both come from `supabase/fit-trust-gallery.sql` (with the extra measurements). Until it's run, Style ideas is empty and no badges show — nothing breaks.

## Worldwide: currencies, yards or metres, phones and dates

- **Currencies.** Every tailor, fabric seller, price, fabric, order, invoice and payment has a currency (ISO code: GBP, NGN, GHS, USD, EUR, CAD, ZAR, KES …). A new tailor or seller gets their country's currency and can change it in *Business → My profile* or the seller's *Shop profile* (their prices are converted at that day's rate and tidied). Money is written the currency's own way: **£1,250**, **₦250,000**, **$1,250.00**, GH₵1,250.00, KSh 1,250.00. Everything that was in the database before is GBP, and its money never changed.
- **Quotes are in the tailor's currency.** When a tailor quotes fabric from a seller who uses another currency (a London tailor and a Lagos seller, say), **the database** converts the fabric cost when the quote is sent (`wearvia_send_quote`), saves the exchange rate and its date on the order, and the quote says so: *"4.5 yd × ₦15,000 = ₦67,500 · £1 = ₦1,752.98 on 25 Sep 2026"*. The customer pays the tailor's currency; the seller's order line stays in naira, so the seller is paid what they asked. Walk-in orders work the same way.
- **Exchange rates.** One rate per currency (against the US dollar) in the `exchange_rates` table, updated every day by the GitHub Action **Exchange rates** (`scripts/update-exchange-rates.mjs`) from free feeds that include NGN and GHS (open.er-api.com, with fawazahmed0/currency-api as a back-up). A quote is refused if the rates are more than a week old, rather than use a stale rate. Customers see an **approximate** price in their own currency after a price in another one — *"₦15,000 / yd ≈ £9"* — always marked "≈" with a note that it's approximate and what they'll actually pay in.
- **Yards or metres.** Fabric stock is always stored in yards. Tailors and sellers in the UK, Nigeria, Ghana and the USA see and type yards; everyone else sees and types metres (1 yd = 0.9144 m exactly — the database converts). The marketplace shows each fabric per yard or metre to match the tailor the customer is ordering from.
- **Inches or centimetres.** Customers choose (on the measurements screen, or in Profile); measurements are stored in inches. Tailors see both.
- **Phone numbers** have a country code picker (sign-up, joining as a tailor, seller shop profile, walk-in customers, team members, the customer's profile) and are saved as e.g. *+234 803 555 0142*.
- **Dates and times** show in the viewer's own format and time zone (chat times, due dates, invoices).
- **Dashboard totals** are kept per currency and shown side by side (*£1,250 · ₦250,000*) — never added together.

## Keeping orders on NebedaHub

So customers and tailors are protected, orders stay in the app (`supabase/no-leakage.sql` does this in the database, so it can't be got round; `js/no-leakage.js` uses the same rules for the demo and the screens):

- **Public profiles, search and the Google pages** show only the business name, area (e.g. "Gillingham · ME7"), specialities, photos, rating, reviews and *Request a quote*. No address, phone, email, website or social links. A tailor's position is always rounded to about 1 km (the old "show my exact address" switch is gone).
- **The contact-details filter** hides phone numbers, email addresses, website links, WhatsApp / Instagram / social handles and "call me on…" / "pay me directly" / "outside the app" messages, replacing them with *[contact details hidden]*. It runs on every chat message (both sides), tailor descriptions, portfolio captions, services, reviews and the customer's style note. Measurements, dates, yards and prices are left alone.
- **In the chat** a message that had contact details shows *"Contact details are hidden. Please keep your order on NebedaHub so you're protected."* — and the same warning appears while typing. The original is kept for safety: only the NebedaHub admin can read it, in **NebedaHub Admin → Hidden contact details**.
- **Delivery and fitting details:** once the customer's deposit is **confirmed**, both sides see a box with the tailor's business address and the customer's delivery address (the customer adds it on the deposit screen or in the box). Before that, neither side sees them.
- **Customers' phone numbers and emails** aren't shown to tailors (only for walk-in customers the tailor added themselves). Everything goes through the chat.
- **Quote and payment screens** say: *"Pay through NebedaHub to be protected: your money is safe until your outfit is delivered."*
- **Tailor terms:** tailors tick *I agree to the NebedaHub tailor terms* when they sign up (or join, or in Business → My profile). The admin can't approve a new tailor until they have.

## Pages for Google

The app's addresses use `#`, which search engines mostly ignore, so `scripts/build-tailor-pages.mjs` writes ordinary pages from the approved tailors in Supabase (publishable key only): `tailors/` (all countries), `tailors/uk/london/`, `tailors/nigeria/lagos/` and so on, and `tailor/<web-address>/` for each tailor — each with its own title, description, heading, Open Graph tags and JSON-LD (LocalBusiness / ItemList), plus `sitemap.xml` and `robots.txt`. The pages also load the latest results live and link into the app. The GitHub Action `.github/workflows/tailor-pages.yml` rebuilds them every day and on every merge into `main`, and publishes the site to GitHub Pages at **https://nebedahub.com/** — the files in this `wearvia/` folder are published at the top of the domain (the repository variable `SITE_URL` is `https://nebedahub.com`). The app used to be at `/wearvia/`: `scripts/old-address-redirects.mjs` keeps those old links working (including `#/…` app links and tailor pages) by sending them to their new addresses, and removes the old offline copy from phones that installed it. To build them yourself: `node scripts/build-tailor-pages.mjs` (or `OFFLINE=1 node scripts/build-tailor-pages.mjs` for just the standard city pages).

## Install it on a phone

Each app can be added to the home screen on its own — open its address, then on iPhone, Safari → Share → *Add to Home Screen*; on Android, Chrome → ⋮ → *Install app*. They install as separate apps with their own names and icons (NebedaHub, NH Business, NH Sellers, NH Admin), each with its own `manifest.webmanifest` and `sw.js` in its folder (scope `/`, `/business/`, `/sellers/`, `/admin/`); the shared work is in `js/sw-core.js`. It only stores the app's own files so it opens quickly; it never stores anything from Supabase (orders, chats, photos, sign-ins).

## The order steps

Every order follows these 16 steps, in this order (from the spec):

| # | Step | Where it happens |
|---|------|------------------|
| 1 | Customer chooses outfit type and design options | Customer app → outfit picker, then Design |
| 2 | AI design concept — approve or regenerate | Customer app → AI Design Concept |
| 3 | Measurements saved to the customer's profile | Customer app → My Measurements (saved as this year's profile) |
| 4 | Fabric selected from the marketplace | Customer app → Fabric Marketplace (photo grid from independent sellers, live stock), then **Send to tailor**. Nothing is bought yet and there's no price: the order is saved as a request, *Waiting for tailor's quote* |
| 5 | Tailor's quote | The yards can't be worked out from the outfit or measurements alone, so the tailor decides them. Business → **Quote requests** → open the request, chat with the customer, enter the yards (and another fabric if agreed) → **Send quote**. The price is yards × the seller's price per yard + tailoring + embroidery + delivery from the price list — worked out by the database |
| 6 | Quote accepted — fabric bought | Customer app → the order (or its chat) → **Accept quote**. Only now does the fabric come out of stock, the seller get their order line and the invoice get made. Or **Ask a question** in the chat instead |
| 7 | Deposit paid (60%) | Customer app → Pay deposit. Checkout is a demo, so the deposit shows as **awaiting confirmation** until Nebeda Threads confirms it in Business → Payments. Production can't start before that |
| 8 | Tailor assigned | Automatic when the quote is accepted: the least busy person in each role |
| 9–13 | Cutting → Sewing → Embroidery → Fitting → Quality control | Business → Production or the order page |
| 14 | Balance paid | Customer pays in their order, or the shop records it in Payments. Orders can't move on until it's paid |
| 15 | Delivery | Business → Deliveries: dispatch with a courier, then move the parcel along to *Delivered* |
| 16 | Customer leaves a review | Customer app → order → Leave a Review (only after delivery) |

The app won't let anyone skip a step: for example, nobody can pay before the quote is accepted. If the fabric sells out before the customer accepts, they're told in the chat and the request goes back to the tailor to suggest another fabric and send a new quote.

**The order chat.** Every order has a chat between the customer and the Nebeda Threads team — text and photos — that stays open for the whole order: agreeing the yards, then questions, fittings and updates. The newest messages show first (*Show earlier messages* for the rest), and both sides get a red unread badge (the customer on *Orders*, the team on *Quote requests* and *Orders*). The team sees the style photos, design and measurements next to the chat. Walk-in orders taken in the shop skip the quote: the team enters the yards directly.

## What's inside

**Customer app**

| Screen | What it does |
|--------|--------------|
| Home | Find tailors, start an order (you pick the tailor first), explore the marketplace; small links to NebedaHub Sellers and NebedaHub Business |
| Outfit picker & Design | Agbada, Kaftan, Senator, Bubu, Two Piece, Dress, Wedding, Suit, Aso Ebi, Custom; colour, embroidery, sleeve, neck |
| Upload a Style | *I have a photo of the style I want*: up to 5 photos (Instagram, TikTok or Pinterest screenshots, or camera photos), the link to the post, and a note such as "same dress but longer sleeves and in green" |
| AI Design Concept | A drawing made from the customer's choices. *Regenerate* makes a new version. Uploaded style photos show above it as *Your inspiration* |
| Measurements | 30 measurements, saved per year: the eight main ones (chest, waist, shoulder, sleeve, trouser length, neck, hips, length) and 22 more under *More measurements* (head, under bust, armhole, bicep, wrist, arm span for agbada, thigh, knee, inside leg, rise, full length, height …). *📏 How to measure* shows a one-line tip under each. Tailors only see the extra ones the customer filled in |
| Fabric Marketplace | Photo grid of approved fabrics from every seller, priced per yard. Search, and filter by type, colour, price, seller and in-stock. Each fabric has a page with all its photos, description and seller. The customer only chooses the fabric — the tailor decides the yards |
| Send to tailor | A summary of the order, what happens next, and an optional note to the tailor. Nothing to pay |
| Chat | Text and photos with Nebeda Threads on every order, with the style photos and measurements one tap away |
| Quote & Payment | The tailor's itemised quote with *Accept quote* / *Ask a question*; then the deposit by card, Apple Pay or bank transfer (demo, no real money) |
| My Orders & Tracking | All 16 steps, who is working on it, balance due, invoice and delivery tracking |
| Designers, Ready to Wear, Profile | Nebeda Threads' profile and reviews, the ready-to-wear shop, and the customer's details |

**Business dashboard** (NebedaHub Business)

| Tab | What it does |
|-----|--------------|
| Dashboard | Order count, revenue, estimated profit, pending payments, customers waiting for a quote, new messages, late orders, low stock, what's due soon, and *Ask NebedaHub AI* (answers from your data) |
| Quote requests | Customers who sent their order in. Open one to chat, see their style photos, design and measurements, enter the yards (or change the fabric) and *Send quote*. A live preview shows the quote before you send it |
| Orders | Every order being made, live (📷 marks orders with style photos, 💬 new messages). Take walk-in orders (you enter the yards). Open an order to chat with the customer, move it along, assign staff, take payments and dispatch it. If the customer uploaded a style, the order page opens with *Customer's style — copy this*: the photos (tap for full size), their note and the link |
| Production | A board of every order by the last step it finished. Orders with style photos show the photos, note and link on their card so the tailors know what to copy |
| Tailor Team | Who is doing cutting, sewing, embroidery, finishing and QC, and what's waiting for them |
| Customers | Order history, spend, favourite colour, notes and measurement profiles |
| Measurements | Save and edit any customer's measurements |
| Payments | Record payments, see balances and payment history |
| Prices | Tailoring price for each outfit, embroidery prices and the delivery price. The database uses these in every quote the tailor sends. Typical yards is only a starting point for walk-in orders; customers never see it. Walk-in orders can use your own price instead |
| Wedding Orders | One event with many people, each with their own outfit and status |
| Ready to Wear | Items, stock and sales |
| Deliveries | Dispatch orders and update courier tracking |
| Invoices | Made automatically for every order; download (print to PDF) or share |

**NebedaHub Admin** (`/admin/`, admins only)

| Tab | What it does |
|-----|--------------|
| Overview | Every tailor, fabric seller, customer and order on NebedaHub, and what's waiting for approval (new tailors, sellers' fabrics), low stock and hidden contact details |
| Tailors | Approve new tailors, hide one (with a note they see) or put them back |
| Seller applications | New fabric sellers' applications: contact details, address, what they sell and sample photos. *Approve*, *Ask for changes* (with a note) or *Hide*. A shop's fabrics only reach customers once the shop is approved |
| Seller fabrics | Approve sellers' fabrics or hide them (with a reason the seller sees), and see every seller's shop, fabrics and sales |
| Fabric inventory | Live stock in yards, low-stock warnings (under 10 yd), restocking, new fabrics and suppliers |
| Specialities | The list tailors choose from and customers filter by |
| Hidden contact details | Chat messages where the filter hid contact details, with what was really written |

**NebedaHub Sellers** (`/sellers/`)

| Tab | What it does |
|-----|--------------|
| Sell on NebedaHub | How selling works (Apply → NebedaHub review → Approved), why sell, and *Start your application* or *Sign in* (in the demo: choose a shop) |
| Apply to sell / Shop & application | Business name, contact name, phone (with country code), email, address, country, city and postcode, the area customers see, what they sell, up to 5 sample photos, currency, delivery time, logo and the seller terms. Customers and tailors only ever see the shop name, area, logo and fabrics |
| My fabrics | The seller's stall: every fabric with its status (*Live*, *Waiting for approval*, *Hidden*, *Out of stock*). Edit, mark out of stock / back in stock, or delete |
| Add a fabric | Up to 5 photos (the first is the cover), name, type, colour, price per yard (or metre) in the seller's own currency, stock, smallest order and a description |
| Orders | Every order that uses the seller's fabric: length, price, who it's for (first name only) and the tailor to send it to. **Confirm stock**, then **Dispatch…** with the courier, tracking number, an optional photo of the parcel and a note. The tailor's address, and dispatching, only unlock once the customer's deposit is confirmed. The tailor sees the tracking on their order |

**The application.** A new shop starts as *In review*: the seller sees *Application submitted → NebedaHub review → Approved* at the top of every page, and can add fabrics while they wait — nobody else sees them. The admin approves the shop in NebedaHub Admin → *Seller applications* (or asks for changes with a note; the seller fixes it and presses *Send my application again*). Shops from before applications existed are already approved.

**Roles are kept apart.** Being a tailor and being a fabric seller are separate approvals: a tailor who wants to sell fabric applies in NebedaHub Sellers, and a seller who wants to tailor joins in NebedaHub Business — each waits for the admin. The database enforces it (`supabase/sellers.sql`): only a shop's own account can add or change its fabrics and move its orders along; a tailor can read the seller's progress on their own orders but can't change it.

**Sending straight to the customer** is built in but switched off (fabric goes to the customer's tailor), so customers' addresses stay private. Turning it on later needs a small database change that gives the seller the customer's address after the deposit.

How fabric approval works: new fabrics wait for the NebedaHub admin to approve them (NebedaHub Admin → Seller fabrics) before customers see them. Changing a live fabric's photos, name, type, colour or description sends it back for a quick check; price and stock changes go live straight away. If the admin hides a fabric, the seller sees the reason on their stall.

Sample customers, fabrics, orders, payments and fabric sellers load automatically so you can try everything straight away. **To let a fabric seller try it**, send them **https://nebedahub.com/sellers/demo/** (it opens the Sellers demo straight away, and shows a proper preview on WhatsApp), or they can press **Try the demo** on the Sellers welcome page or **Open the demo** at the bottom of any app. The Sellers demo opens as **Lagos Wax Prints** (Lagos, naira, by the yard) with orders to confirm, dispatch and one already dispatched; **Aba Textile Hub** is a new shop waiting in NebedaHub Admin → Seller applications. Twelve more sample sellers are included — four with full market stalls (Mama Titi Wax Prints, Kente Corner, Indigo Adire Studio and Lace Lounge), with one fabric waiting for approval, one hidden and one sold out. Their photos are drawn patterns, so you can replace them with real ones.

## Try it out

- **Place an order as a customer:** NebedaHub → *Start an Order* → choose a tailor → *Request a quote* → pick an outfit → design it → *Generate AI Concept* → *Approve* → enter your name and measurements → pick a fabric → *Continue with this fabric* → *Send to Tailor*. The order shows *Waiting for tailor's quote*; tap *Chat with Nebeda Threads* to send a message or photo.
- **Quote it as the tailor:** NebedaHub Business → *Quote requests* → open the request → reply in the chat → enter the yards → *Send quote*.
- **Accept it:** back in the Customer app, open the order → *Accept quote* → *Pay deposit*. The order shows *Deposit awaiting confirmation*. (The sample data already has one request waiting for a quote, NT-1009, and one quote waiting to be accepted, NT-1010.)
- **Confirm the deposit:** Business dashboard → *Payments* → *Awaiting confirmation* → *✓ Confirm*.
- **Order from a photo:** Customer app → *Start an Order* → pick an outfit → *I have a photo of the style I want* → add photos, paste the post's link, write what to change → *Continue to Design* → then the same steps as above. The photos, link and note appear on the order page and the Production board.
- **Make it:** Business dashboard → Orders → open the order → click *Mark cutting done*, then sewing, embroidery, fitting and quality control.
- **Pay the balance:** back in the Customer app, open the order and click *Pay balance*. Then confirm it in Business → Payments.
- **Deliver it:** in the order page, click *Dispatch order*, then move the parcel along until it's *Delivered*.
- **Review it:** in the Customer app, open the order and click *Leave a Review*.
- **Sell fabric:** NebedaHub Sellers → *Sign out* → *Start your application* → fill it in → *Send my application* → add a fabric with some photos. Then NebedaHub Admin → *Seller applications* → *Approve*, and *Seller fabrics* → *Approve*. It now shows in the customer app's Fabric Marketplace (🧶 Fabrics). When a customer orders an outfit in it, the order appears in the seller's *Orders* tab.

## Where is my data saved?

**Live (signed in):** in Supabase, so it's the same on every phone and laptop. Photos go to Supabase Storage: fabric photos and seller logos in public buckets, customers' style photos and chat photos in private buckets that only the customer and the Nebeda Threads team can open. Photos are shrunk before uploading (fabric photos to 1200 pixels, style photos to 1280, logos to 320) — a 1–2 MB phone photo becomes about 150–250 KB. The app checks for changes made on other devices whenever you move between pages, and every 45 seconds. An order that's half-way through (before the deposit) is kept on that device until it's paid for.

Who can do what is decided by the database, not by the browser (see `supabase/setup.sql`):

| Person | How they get an account | What they can do |
|---|---|---|
| Customer | Creates one: *I want outfits made* | Their own profile, measurements, orders, chats and payments. Payments always start as *awaiting confirmation*. They can never set yards or prices: the tailor sends the quote and the database works it out. They can't move production stages or mark anything paid, and can only see their own chats and chat photos |
| Fabric seller | Creates one: *I sell fabric* | Their own shop and fabrics. New or changed fabrics wait for approval; they can't approve their own. They see the orders that use their fabric (customer's first name only) |
| Tailor staff | The owner adds their email in Tailor Team → *Team logins*; they then create an account in NebedaHub Business with that email (*I work for a tailor*) | Their tailor's Business dashboard: confirm payments, move production stages, manage everything |
| Owner / admin | Set once in the Supabase SQL Editor (see below) | Everything, plus adding and removing staff logins |

**Demo mode:** in this browser only — the data in **localStorage**, uploaded photos in **IndexedDB**. Click **Reset to sample data** at the bottom of the page to start over, or **Leave demo** to go back to the sign-in page.

## Connecting to Supabase (one-off set-up)

The app is already pointed at the NebedaHub Supabase project in `js/config.js` (the project URL and the *publishable* key — that key is meant to be public). **Never put the secret key in the app.**

1. **Run the database scripts.** Supabase → *SQL Editor* → *New query* → paste all of `supabase/setup.sql` → *Run*. It adds the missing tables, columns, security rules and photo buckets without touching your existing data. Then open another *New query*, paste all of `supabase/yards.sql` → *Run*. It switches the fabric columns from metres to yards and converts what's in them (money already charged doesn't change). Then do the same with `supabase/prices.sql`: it adds the price list (Business → Prices), makes the database price every customer order, and removes old unused metre functions. Then `supabase/tailor-quote.sql`: customers' orders become quote requests that the tailor prices, adds the order chat and its private `chat-photos` bucket, and ends with a report where every line should say OK. Then `supabase/tailors-near-me.sql`: many tailors (profiles, countries, specialities, per-tailor price lists and notes, approvals, the distance search, the `designer-photos` bucket, and security rules so each tailor only sees their own). It ends with a report where every line should say OK. Then `supabase/no-leakage.sql`: the contact-details filter on chats, profiles and portfolios (the originals are kept for the admin), no public addresses, customers' contact details kept from tailors, the delivery and fitting details after a confirmed deposit, and the tailor terms — merge the app update straight after it. It ends with a report where every line should say OK. Then `supabase/worldwide.sql`: currencies, the daily exchange rates, yards or metres, customers' country and units — merge the app update straight after it. Its report tries a London (GBP) and a Lagos (NGN) tailor quoting a Lagos seller's fabric and undoes it; every line should say OK. Then `supabase/sellers.sql` — **before** merging the NebedaHub Sellers update: seller applications and approval, fabrics only from approved shops, sellers' contact details kept private, seller orders (stock confirmed, dispatched with tracking), the private `seller-files` bucket, and rules so tailors can't use selling tools. Its report tries a new seller applying, the admin approving and a dispatch with your own accounts, then undoes it; it ends with *ALL DONE — OK*. All eight are safe to run again — but if you ever re-run an earlier file, run the files after it again, in order.
2. **Set the sign-in addresses.** Supabase → *Authentication* → *URL Configuration*: set *Site URL* to `https://nebedahub.com`, and under *Redirect URLs* add `https://nebedahub.com/**` (or each app on its own: `https://nebedahub.com/`, `https://nebedahub.com/business/`, `https://nebedahub.com/sellers/`, `https://nebedahub.com/admin/`). Each app asks Supabase to send its sign-up and password emails back to itself, so the link opens the app the person used. If you changed the email templates (*Authentication* → *Emails*), their links must use `{{ .ConfirmationURL }}` (not `{{ .SiteURL }}`), or every link lands in the customer app.
3. **Turn on the daily exchange rates.** GitHub → the repository → *Settings → Secrets and variables → Actions → New repository secret*: name `SUPABASE_SECRET_KEY`, value the project's **secret** key (Supabase → *Project Settings → API Keys*). Then *Actions → Exchange rates → Run workflow* once. It runs by itself every morning after that. (The secret key is only ever used by that Action — never in the app.)
4. **Keep email confirmation on.** Supabase → *Authentication* → *Sign In / Providers* → *Email*: leave *Confirm email* switched on. Staff logins are only granted to confirmed emails.
5. **Make yourself the owner.** Open the app, create an account with your email (choose *I want outfits made*) and confirm it. Then in the SQL Editor run
   `select public.wearvia_make_owner('your-email@example.com');`
   Then sign in to NebedaHub Admin at `https://nebedahub.com/admin/` with the same email.

## Project files

```
wearvia/
├── index.html           NebedaHub, the customer app (https://nebedahub.com/)
├── business/            NebedaHub Business: index.html, manifest.webmanifest, sw.js
├── sellers/             NebedaHub Sellers: the same three files
├── sell/                The old address: sends visitors to /sellers/ and removes the old installed copy
├── admin/               NebedaHub Admin: the same three files
├── supabase/
│   ├── setup.sql        Run once in the Supabase SQL Editor: tables, security rules, photo buckets
│   ├── yards.sql        Run after setup.sql: switches fabric from metres to yards
│   ├── prices.sql       Run after yards.sql: the price list, and orders priced by the database
│   ├── tailor-quote.sql Run after prices.sql: quote requests, the tailor's quote, and the order chat
│   ├── tailors-near-me.sql Run after tailor-quote.sql: many tailors, profiles, approvals, the distance search
│   ├── auto-release.sql Run after stripe-payments.sql: releases the tailor's held 30% 7 days after delivery if the customer says nothing
│   ├── no-leakage.sql   Run after tailors-near-me.sql: hides contact details, delivery details after the deposit, tailor terms
│   ├── worldwide.sql    Currencies, daily exchange rates, yards or metres, inches or centimetres
│   ├── sellers.sql      Seller applications, private seller details, seller orders and dispatch
│   └── fit-trust-gallery.sql The extra 22 measurements, the ID verified badge and Style ideas (run before merging that update)
├── tailors/             Pages for Google, built by scripts/build-tailor-pages.mjs (plus seo.css / seo.js)
├── tailor/              One page per approved tailor (built by the same script)
├── manifest.webmanifest, sw.js, icons/   Installable customer app; each app's icons are in icons/
├── css/
│   └── style.css        Colours, fonts and layout
└── js/
    ├── vendor/supabase.js The Supabase library (kept here so there's still nothing to install)
    ├── config.js        The Supabase project address and publishable key
    ├── apps.js          Which of the four apps this page is, links between them, old addresses
    ├── no-leakage.js    The contact-details filter (same rules as the database), the tailor terms and the pay line
    ├── data.js          Settings, the 16 order steps, sample data, saving/loading, helpers
    ├── tailors-data.js  Many tailors: lookups, each dashboard's own data and prices, demo tailors, demo search
    ├── countries.js     The country list for the demo (the live one is in the database)
    ├── worldwide.js     Currencies and money, exchange rates, yards or metres, inches or cm, phone picker, local dates
    ├── geo.js           Location, distances, miles/km, postcode lookups (postcodes.io, OpenStreetMap)
    ├── tailors.js       Find tailors near me, tailor pages, the ID verified badge
    ├── styles.js        Style ideas: every tailor's work in one feed, and Make me this
    ├── tailor-join.js   NebedaHub Business before you're a tailor: welcome page and Create your tailor profile
    ├── tailor-admin.js  Business → My profile, and Admin → Tailors and Specialities
    ├── admin.js         NebedaHub Admin: Overview and Hidden contact details
    ├── pwa.js           Makes each app installable
    ├── sw-core.js       The offline copy, shared by every app's sw.js
    ├── cloud.js         Live mode: loading from and saving to Supabase, photo uploads
    ├── auth.js          Sign in, create an account, reset a password, demo mode
    ├── photos.js        Saves uploaded photos and logos, resizes them, draws the sample fabric photos
    ├── sellers-data.js  Every read and write for fabric sellers, their fabrics and orders; sample sellers
    ├── concept.js       Draws the design concept
    ├── marketplace.js   The customer Fabric Marketplace: photo grid, filters, fabric page
    ├── inspiration.js   Upload a Style: the customer's photos, link and note, and how the shop sees them
    ├── chat.js          The chat on every order: messages, photos, unread badges
    ├── seller.js        NebedaHub Sellers: onboarding, the application, fabrics, orders and dispatch
    ├── seller-fabrics.js Admin → Fabric sellers: approve or hide sellers' fabrics
    ├── customer.js      Every customer app screen
    ├── dashboard.js     Business dashboard and Ask AI
    ├── quotes.js        Quote requests: chat, enter the yards, send the quote
    ├── orders.js        All orders, walk-in orders, the order page
    ├── production.js    Production board
    ├── team.js          Tailor team
    ├── customers.js     Customer profiles
    ├── measurements.js  Measurements
    ├── fabrics.js       Admin → Fabric inventory and suppliers
    ├── payments.js      Payments
    ├── prices.js        Prices (the price list)
    ├── weddings.js      Wedding and group orders
    ├── shop.js          Ready-to-wear
    ├── deliveries.js    Deliveries
    ├── invoices.js      Invoices
    └── app.js           Page addresses, tabs, who can open which app, and start-up
```

After any change, the app calls `saveData()` and `renderAll()`. In demo mode `saveData()` writes to the browser; in live mode it hands over to `cloud.js`, which sends only what changed to Supabase and then reloads, so the screen shows what the database accepted.

## Customising

Open `js/data.js` and change the settings at the top:

```js
const APP_NAME = "NebedaHub";          // the platform name
const SHOP_NAME = "Nebeda Threads";  // the first shop using it
const DEPOSIT_RATE = 0.6;            // 60% deposit
const DELIVERY_FEE = 15;
```

Tailoring prices (and the typical yards used as a starting point for walk-in orders), embroidery prices and colours are in the lists just below — NebedaHub's starting prices, in pounds; a new tailor's list starts in their own currency, converted. Fabric stock is kept in yards; the low-stock warning level is `LOW_STOCK_YARDS` (10). Currencies, which countries use yards and the demo's sample exchange rates are in `js/worldwide.js` (the live ones are in the database). To change the look, edit the colours at the top of `css/style.css` (for example `--gold` and `--navy`).

If you change the sample data in `data.js`, click **Reset to sample data** in the app to load it.

## What's a stand-in for now

These parts work in the app but need real services before going live (see section 5 of the spec):

- **AI design concept:** drawn in the browser from the customer's choices. Swap `conceptSVG()` in `concept.js` for an image-generation API.
- **Payments:** a demo checkout. No money is taken; every payment made in the app waits for Nebeda Threads to confirm it. Stripe goes here — when it does, a Stripe webhook should mark payments as confirmed instead of a person.
- **Ask NebedaHub AI:** answers a set of common questions from your data. It isn't a language model.
- **Delivery tracking:** tracking numbers are made up. Connect Royal Mail, DHL or Shippo.
- **Designers:** many tailors can join. Commission payouts between NebedaHub and tailors need Stripe Connect first; the fabric marketplace (approving sellers' fabrics, stock) is run by the admin.

