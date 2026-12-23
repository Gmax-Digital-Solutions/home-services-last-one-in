# Customizing this site for a pool company

Work down this list. Save a file and the running site updates by itself.

## 1. The company (`src/config/site.ts`)

Name, phone, address, license and menu links. The logo is the name in text, so changing `name`
changes it everywhere.

**Booking:** first visits happen in the `window`, on the `weekdays`, except the `holidays`. `choices`
is how many mornings people can pick from. Already using Skimmer, Jobber or similar? Paste the
booking link into `booking.url` and every button goes there.

Without that link, a booking arrives as an email. Nothing checks whether that morning is full, so
**somebody has to text each person back**.

## 2. Colors (`src/config/palettes.ts`)

Set `palette` in `site.ts` to `lawnChair`, `flamingo`, `beachBall` or `popsicle`. For the client's own
brand, copy a block, rename it and change the values. Two rules keep it looking like a pool:

- `shallow` to `bottom` is the water. Each one has to be darker than the last.
- `chair` is every button. Pick a color the water never uses.

Then run `npm test`: it fails if any text would be hard to read.

## 3. Logo and typefaces

To use an image for the logo, change `Wordmark` in `src/components/demo/company.tsx`. The browser
tab icon is `src/app/icon.svg`.

For another typeface, put a `.woff2` file in `src/fonts` and point to it in `src/app/layout.tsx`.

## 4. Photos (`src/config/images.ts`)

Put the new file in `public/images`, change `src`, and describe the picture in `alt`. Use photos
at least 2000 pixels wide. Two of them are special:

- **`stillPool`**, on the first screen: the page's own water starts where this photo ends, so keep a
  pool along the bottom of it.
- **`poolFloor`**: the number painted on the floor is what clears. For a new one, take a photo straight
  down through clean water. Then check where the number sits: `focus` places it on the big photos, and
  `.port img` in `src/app/parts.css` places it in the round windows.

The people look best on their own, outdoors, and not posing with a test kit.

## 5. Prices (`src/content/prices.ts`)

Every number lives here and changes everywhere at once: the first page, Green pools, Prices, and the
plan on the booking page. The price for a month is the size, plus the trees, minus the screen.

## 6. The crew (`src/content/crew.ts`)

- `crew` is who they are. `score` and `verdict` are for the cannonball.
- `week` says whose day is whose. Keep it the same as each person's `when`: `npm test` checks.

## 7. The words (`src/content`)

- `home.ts`, `weekly.ts` and `green.ts`: one file for each page. `{city}` becomes the city.
- `looks.ts`: "Can we swim yet?", one line for each day. The last line has to say the chlorine's back
  to normal, and `npm test` checks that too.
- `weekly.ts` also has the twelve months. They're about the Gulf Coast, so read them again for
  another part of Florida.
- `book.ts` and `privacy.ts`: the form and the privacy page. **Don't add a box for the gate code.**
  Codes shouldn't sit in an email inbox.

## Before a real company goes live

- [ ] Replace every sample: prices, timings, crew, phone number and address. Search `src` for `[`.
- [ ] The client's own technician checks everything about water: how many days a green pool takes,
      when it's safe to swim, and the advice not to drain it.
- [ ] The client confirms every promise: the same person each week, the same price all year, a photo
      after each visit, no contract, one text to confirm and one on the way.
- [ ] Show the right license. Florida has different rules for cleaning a pool and for repairing or
      installing equipment, so the client should check which work their license covers.
- [ ] Confirm the insurance and background checks on Who's coming, or take those lines out.
- [ ] Get written consent wording for text messages from the client's lawyer or texting service.
- [ ] Replace the photos with real pools and the real crew, with permission. See
      [CREDITS.md](CREDITS.md).
- [ ] A lawyer reviews `src/content/privacy.ts` and how the company handles what people send.
- [ ] Set up email with [Resend](https://resend.com) using `.env.example`, then send yourself a
      booking.
- [ ] Set `DEMO_MODE=false` and `NEXT_PUBLIC_SITE_URL` where the site is hosted. That removes the
      panel and demo notes, and lets search engines in.
- [ ] Update the allowed sites in `next.config.ts` (`frame-ancestors`).
