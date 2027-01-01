---
title: A shop on your own website
description: "Show your gear, prices and free days on your own site, and take orders there."
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/shop-api.md
---

Your website can show your gear, take orders and let customers look after their rentals, in your own design. It asks this program
for everything over the [API](/docs/developers/api), with a **website key** that may stand in a public page.

You don't need this to have a shop. The Storefront plugin has one of its own at `/gear`. This is for when you have a website and want
the shop in it.

## Try it in ten minutes

1. Install **Storefront**, **Pricing and invoices** and **API** under **Settings → Plugins**, and put some gear on the shop. Add
   **Customer portal** if customers should sign in.
2. Open **Settings → API keys → Website keys** and press **Make the website key**. Write the address of your website, such as
   `https://www.example.com`.
3. Take the folder [examples/shop-website](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/examples/shop-website): one page, a style sheet and one script, with no library.
   Write your address and your key in `config.js`.
4. Put the four files on your website and open the page.

While you try it on your own computer, add `http://localhost:8080` (or the port you use) to the key's sites.

## What a website key can do

Only what a visitor to your shop can do. Anybody can read it in your page, so there is nothing in it to steal.

| It can | It can't |
|---|---|
| Read what is on the shop, prices and what is free | Read gear that isn't on the shop, serial numbers or notes |
| Fill a cart and place an order, by the shop's own rules | Set a price, or say that something was paid |
| Email a customer a link to sign in | Learn whether an address is a customer's |
| Show a signed-in customer their own rentals, invoices, quotes and certificates | Show one customer another's |

It works on the sites you list, `https` only (`http` for your own computer). With and without `www` are two sites.
**Also a phone app, or the site's own server** lets it work where no browser says which site is asking.

A listed site is something a browser says, and a program can say anything. So the key alone never holds gear back. That is done by
what stands behind an order, below.

## Sending a request

Send the key with every request, in a header:

```js
const res = await fetch('https://rental.example.com/api/v1/shop/products?from=2027-03-14&to=2027-03-16', {
	headers: { authorization: 'Bearer ccs_…' }
});
const { data, next_after } = await res.json();
```

A cart, an order and a customer's session are tokens. You get each once, keep it in the browser, and send it in a header: `X-Cart`,
`X-Order` and `X-Session`. Never put them in an address, because addresses are written down in logs. You may send all of them with every
request.

Amounts are in cents. Days are `2027-03-14` in the shop's own time zone, which `GET /shop/info` tells you.

## An order, from start to end

| Step | Address |
|---|---|
| The shop's name, times, places and rules | `GET /shop/info` |
| What there is, with prices, and how many are free for some days | `GET /shop/products` |
| Start a cart, with days and gear | `POST /shop/cart` |
| Read it, with prices worked out now | `GET /shop/cart` |
| Change its days or how many of each | `PATCH /shop/cart` |
| Place the order | `POST /shop/checkout` |
| Confirm it, when an emailed link asked for that | `POST /shop/confirm` |
| See how it stands | `GET /shop/order` |

`POST /shop/checkout` answers one of three things:

- **`placed`**: it is booked. `order.pay_url` is where the customer pays the deposit, on this program's own page. Send them there.
  Your website never sees a card.
- **`check_email`**: nothing is booked yet. We emailed a link that opens your page (`return_to`) with `?confirm=` and a code.
  Show a button, and send the code to `POST /shop/confirm` when it is pressed. Don't do it by itself when the page opens: some mail
  programs open every link they see.
- **`asked`**: nothing is booked until the staff say yes. The customer hears from them.

When somebody comes back from paying, ask `GET /shop/order` again. An order counts as paid when the payment provider told this program
so, never because a page says it.

## What keeps gear from being held for nothing

A cart holds nothing. An order holds gear only when something stands behind it:

- **A deposit paid online.** The gear is kept while they pay, 30 minutes unless you chose otherwise (**Keep the gear while the deposit is paid** in the
  Storefront's settings). `pay_by` says until when. After that the order is let go and the gear is free again.
- **An email address they can open**, when there is no deposit to pay online or the address is already a customer's.
- **A customer who is signed in.**
- **Your staff**, when no email is set up or you look at every order first.

On top of that, one person and one network can place only so many orders, and have only so many unpaid at a time. Your website and the
shop's own pages share these limits, so nobody gets more by using both.

One thing can still be told from outside. With an online deposit, a new address is booked at once while a customer's own gets an
email first. So somebody who tries an address at checkout can tell the two apart. Under **Somebody new**, choose **Opens a link we email them first** if that matters to you: then both get an email.

## Customers signing in

With the Customer portal installed and email set up (`sign_in` in `GET /shop/info`):

| Step | Address |
|---|---|
| Email them a link that opens your page with `?code=` | `POST /shop/sign-in` |
| Swap the code for a session | `POST /shop/session` |
| Who they are, and what they still have to do before booking | `GET /shop/me` |
| Change their name or phone; ask to use another email | `PATCH /shop/me`, `POST /shop/me/email` |
| Their rentals | `GET /shop/me/rentals` |
| Ask to keep one longer, or take that back | `POST` and `DELETE /shop/me/rentals/{id}/more-time` |
| Book one again: start a cart with `again` | `POST /shop/cart` |
| Their invoices and quotes; accept a quote | `GET /shop/me/documents`, `POST /shop/me/quotes/{id}/accept` |
| Their certificates of insurance; send one | `GET` and `POST /shop/me/certificates` |
| Sign out | `DELETE /shop/session` |

`POST /shop/sign-in` always says the same, whoever's address it is. A session works only with keys for the same site.

Not here yet: joining the waitlist, reporting a problem with gear, and seeing strikes. Those are on `/account`.

## When it says no

Every refusal is `{ "error": { "code", "message" } }`. `message` is written for the customer, so you can show it as it is. When boxes
are wrong, `fields` names each with its own words.

| Status | `code` | What to do |
|---|---|---|
| 400 | `bad_request` | Show the words beside the boxes in `fields` |
| 401 | `signed_out` | Forget the session and offer to sign in |
| 403 | `site` | Your site isn’t one of the key’s. Add it |
| 403 | `scope` | This address isn’t for a website key |
| 404 | `no_cart` | Forget the cart and start a new one |
| 409 | `refused` | Somebody else was faster, or a rule says no. Show the words |
| 409 | `shop_closed` | Nothing can be ordered online right now |
| 429 | `too_many` | Too many tries. Wait as long as `Retry-After` says, when it is there |

A visitor's network may ask 120 times a minute, and one key 3,000 times.

## Changing it later

Turn a key off on the same page and the website is refused from then on. When you change a key's sites, a browser that asked before may take
ten minutes to notice.

Every address with a real request and answer is in [the reference](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/api/rest-business.md). A plugin of yours can add addresses for
visitors too: mark a route `visitor: 'only'` ([plugins.md](/docs/developers/plugin-contract)).
