---
title: "The REST API, address by address"
description: "Every address of the API: what it needs, takes and answers, with a real request and its answer."
sidebar_position: 0
---

Every address under `/api/v1`: what it needs, takes and answers, with a real request and the real answer to it. A long answer that is the same record another address reads is shown there once. [The REST API](/docs/developers/api) is the guide: keys, signing in from an app, lists, offline scans and limits. `POST /mcp`, for AI assistants, is in [its own guide](/docs/developers/mcp).

Written by running the API on made-up records and writing down what it says: in the app’s folder, `UPDATE_DOCS=1 npx vitest run tests/unit/api-examples.test.ts`. Change the code or that test, not these pages.

## Reading these pages

Send the key with every request that needs one. The examples leave that line out:

```bash
curl https://your-address/api/v1/items/19 -H 'authorization: Bearer cck_…'
```

A request with a body also needs `content-type: application/json`:

```js
const answer = await fetch('https://your-address/api/v1/check-in', {
  method: 'POST',
  headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
  body: JSON.stringify({ code: 'AA1020' })
});
if (!answer.ok) throw new Error((await answer.json()).error.message);
```

Every address that needs a key also refuses in the ways all do: 401 without a good key, 403 without the scope, 429 past the limit. [The errors table](/docs/developers/api#errors) says what each `code` means.

Three things in the examples are made the same each time, because they differ on every run: label codes, sign-in codes and tokens, and `updated_at`.

## Every address

### [Starting and signing in](/docs/developers/rest/starting-and-signing-in)

| Address | What it does |
| --- | --- |
| [`GET /`](/docs/developers/rest/starting-and-signing-in#get--the-address-itself) | What this address is |
| [`GET /openapi.json`](/docs/developers/rest/starting-and-signing-in#get-openapijson) | This document |
| [`POST /connect`](/docs/developers/rest/starting-and-signing-in#post-connect) | Sign a person in from an app |
| [`POST /sign-out`](/docs/developers/rest/starting-and-signing-in#post-sign-out) | Sign this app out |
| [`GET /me`](/docs/developers/rest/starting-and-signing-in#get-me) | Who is calling, and the program it is for |

### [Your own Home](/docs/developers/rest/your-own-home)

| Address | What it does |
| --- | --- |
| [`GET /home`](/docs/developers/rest/your-own-home#get-home) | Your Home |
| [`GET /home/widgets`](/docs/developers/rest/your-own-home#get-homewidgets) | What you may put on your Home |
| [`GET /home/widget`](/docs/developers/rest/your-own-home#get-homewidget) | What one widget shows now |
| [`PATCH /home`](/docs/developers/rest/your-own-home#patch-home) | Arrange your Home |

### [Flags and service](/docs/developers/rest/flags-and-service)

| Address | What it does |
| --- | --- |
| [`GET /services`](/docs/developers/rest/flags-and-service#get-services) | List what was serviced |
| [`GET /gear-flags`](/docs/developers/rest/flags-and-service#get-gear-flags) | List flagged items |
| [`POST /items/{id}/flag`](/docs/developers/rest/flags-and-service#post-itemsidflag) | Flag an item |
| [`POST /items/{id}/flag/clear`](/docs/developers/rest/flags-and-service#post-itemsidflagclear) | Clear an item’s flag |
| [`POST /services`](/docs/developers/rest/flags-and-service#post-services) | Log a service or repair |
| [`POST /service-intervals`](/docs/developers/rest/flags-and-service#post-service-intervals) | Set how often a model is serviced |

### [Your own fields and details](/docs/developers/rest/your-own-fields-and-details)

| Address | What it does |
| --- | --- |
| [`GET /models/{id}/details`](/docs/developers/rest/your-own-fields-and-details#get-modelsiddetails) | A model’s value, purchase and other details |
| [`PATCH /models/{id}/details`](/docs/developers/rest/your-own-fields-and-details#patch-modelsiddetails) | Set a detail of a model |
| [`PATCH /items/{id}/details`](/docs/developers/rest/your-own-fields-and-details#patch-itemsiddetails) | Set a detail of an item |
| [`GET /kit-models/{id}/details`](/docs/developers/rest/your-own-fields-and-details#get-kit-modelsiddetails) | A kit model’s other details |
| [`PATCH /kit-models/{id}/details`](/docs/developers/rest/your-own-fields-and-details#patch-kit-modelsiddetails) | Set a detail of a kit model |
| [`GET /borrowers/{id}/details`](/docs/developers/rest/your-own-fields-and-details#get-borrowersiddetails) | A borrower’s other details |
| [`PATCH /borrowers/{id}/details`](/docs/developers/rest/your-own-fields-and-details#patch-borrowersiddetails) | Set a detail of a borrower |
| [`GET /detail-fields`](/docs/developers/rest/your-own-fields-and-details#get-detail-fields) | The details that can be kept on a record |
| [`GET /items/{id}/details`](/docs/developers/rest/your-own-fields-and-details#get-itemsiddetails) | An item’s value, purchase and other details |

### [Whole spreadsheets](/docs/developers/rest/whole-spreadsheets)

| Address | What it does |
| --- | --- |
| [`GET /sheets`](/docs/developers/rest/whole-spreadsheets#get-sheets) | A spreadsheet of everything |

### [Short of gear](/docs/developers/rest/short-of-gear)

| Address | What it does |
| --- | --- |
| [`GET /items/{id}/short-without`](/docs/developers/rest/short-of-gear#get-itemsidshort-without) | Which bookings would be short without an item |
| [`GET /shortages`](/docs/developers/rest/short-of-gear#get-shortages) | What reserved bookings are short of |
| [`GET /bookings/{id}/short`](/docs/developers/rest/short-of-gear#get-bookingsidshort) | What a booking is short of, and what would work |

### [Label stocks](/docs/developers/rest/label-stocks)

| Address | What it does |
| --- | --- |
| [`GET /label-stocks`](/docs/developers/rest/label-stocks#get-label-stocks) | List label stocks |
| [`GET /label-stocks/{id}`](/docs/developers/rest/label-stocks#get-label-stocksid) | Get a label stock |
| [`GET /label-stocks/{id}/test-page`](/docs/developers/rest/label-stocks#get-label-stocksidtest-page) | A label stock’s test page |
| [`POST /label-stocks`](/docs/developers/rest/label-stocks#post-label-stocks) | Add a label stock |
| [`PATCH /label-stocks/{id}`](/docs/developers/rest/label-stocks#patch-label-stocksid) | Change a label stock |
| [`DELETE /label-stocks/{id}`](/docs/developers/rest/label-stocks#delete-label-stocksid) | Delete a label stock |

### [Labels](/docs/developers/rest/labels)

| Address | What it does |
| --- | --- |
| [`GET /label-formats`](/docs/developers/rest/labels#get-label-formats) | What labels can be printed on, and how |
| [`POST /labels`](/docs/developers/rest/labels#post-labels) | Print labels as a PDF |
| [`GET /items/{id}/label`](/docs/developers/rest/labels#get-itemsidlabel) | An item’s label as a PDF |
| [`GET /kits/{id}/label`](/docs/developers/rest/labels#get-kitsidlabel) | A kit’s label as a PDF |
| [`GET /label-designs`](/docs/developers/rest/labels#get-label-designs) | List label designs |
| [`POST /label-designs`](/docs/developers/rest/labels#post-label-designs) | Make a label design |
| [`PATCH /label-designs/{id}`](/docs/developers/rest/labels#patch-label-designsid) | Change a label design |
| [`DELETE /label-designs/{id}`](/docs/developers/rest/labels#delete-label-designsid) | Delete a label design |

### [The catalog](/docs/developers/rest/the-catalog)

| Address | What it does |
| --- | --- |
| [`GET /lookup`](/docs/developers/rest/the-catalog#get-lookup) | What a scanned code is |
| [`GET /models`](/docs/developers/rest/the-catalog#get-models) | List models |
| [`POST /models`](/docs/developers/rest/the-catalog#post-models) | Add a model |
| [`PATCH /models/{id}`](/docs/developers/rest/the-catalog#patch-modelsid) | Change a model |
| [`POST /models/{id}/new-items`](/docs/developers/rest/the-catalog#post-modelsidnew-items) | Add items to a model |
| [`POST /models/{id}/stock`](/docs/developers/rest/the-catalog#post-modelsidstock) | Set how many are on hand |
| [`GET /models/{id}`](/docs/developers/rest/the-catalog#get-modelsid) | One model |
| [`GET /models/{id}/combine`](/docs/developers/rest/the-catalog#get-modelsidcombine) | What combining another model into this one would move |
| [`POST /models/{id}/combine`](/docs/developers/rest/the-catalog#post-modelsidcombine) | Make another model part of this one |
| [`GET /categories`](/docs/developers/rest/the-catalog#get-categories) | List categories |
| [`GET /locations`](/docs/developers/rest/the-catalog#get-locations) | List locations |
| [`PATCH /locations/{id}`](/docs/developers/rest/the-catalog#patch-locationsid) | Move a location in the walking order |
| [`GET /items`](/docs/developers/rest/the-catalog#get-items) | List items |
| [`GET /items/{id}`](/docs/developers/rest/the-catalog#get-itemsid) | One item |
| [`PATCH /items/{id}`](/docs/developers/rest/the-catalog#patch-itemsid) | Change an item |
| [`POST /items/{id}/duplicate`](/docs/developers/rest/the-catalog#post-itemsidduplicate) | Add more items like one |
| [`DELETE /items/{id}`](/docs/developers/rest/the-catalog#delete-itemsid) | Delete an item that never went out |
| [`DELETE /models/{id}`](/docs/developers/rest/the-catalog#delete-modelsid) | Delete a model that was never booked |
| [`POST /items/{id}/replace`](/docs/developers/rest/the-catalog#post-itemsidreplace) | Put a new item in an old one’s place |
| [`POST /models/{id}/items`](/docs/developers/rest/the-catalog#post-modelsiditems) | Move items to this model |
| [`POST /items/{id}/codes`](/docs/developers/rest/the-catalog#post-itemsidcodes) | Add a code or a tag to an item |
| [`DELETE /items/{id}/codes`](/docs/developers/rest/the-catalog#delete-itemsidcodes) | Take a code or a tag off an item |
| [`GET /kits`](/docs/developers/rest/the-catalog#get-kits) | List kits |
| [`POST /kits`](/docs/developers/rest/the-catalog#post-kits) | Make a kit |
| [`PATCH /kits/{id}`](/docs/developers/rest/the-catalog#patch-kitsid) | Change a kit |
| [`GET /kits/{id}`](/docs/developers/rest/the-catalog#get-kitsid) | One kit, with its items |
| [`POST /kits/{id}/codes`](/docs/developers/rest/the-catalog#post-kitsidcodes) | Add a code or a tag to a kit |
| [`DELETE /kits/{id}/codes`](/docs/developers/rest/the-catalog#delete-kitsidcodes) | Take a code or a tag off a kit |
| [`POST /kits/{id}/items`](/docs/developers/rest/the-catalog#post-kitsiditems) | Put an item in a kit |
| [`DELETE /kits/{id}/items`](/docs/developers/rest/the-catalog#delete-kitsiditems) | Take an item out of a kit |
| [`POST /kits/{id}/break-up`](/docs/developers/rest/the-catalog#post-kitsidbreak-up) | Break up a kit |
| [`GET /kit-models`](/docs/developers/rest/the-catalog#get-kit-models) | List kit models |
| [`GET /kit-models/{id}/combine`](/docs/developers/rest/the-catalog#get-kit-modelsidcombine) | What combining another kit model into this one would move |
| [`POST /kit-models/{id}/combine`](/docs/developers/rest/the-catalog#post-kit-modelsidcombine) | Make another kit model part of this one |
| [`GET /kit-models/{id}/contents`](/docs/developers/rest/the-catalog#get-kit-modelsidcontents) | What a kit of this kind should hold |
| [`POST /kit-models/{id}/contents`](/docs/developers/rest/the-catalog#post-kit-modelsidcontents) | Say what a kit of this kind should hold |
| [`GET /availability/days`](/docs/developers/rest/the-catalog#get-availabilitydays) | How many are free, day by day |
| [`GET /availability`](/docs/developers/rest/the-catalog#get-availability) | How many are free for given times |

### [Labels to print](/docs/developers/rest/labels-to-print)

| Address | What it does |
| --- | --- |
| [`GET /label-queue`](/docs/developers/rest/labels-to-print#get-label-queue) | Labels still to be printed |
| [`POST /label-queue`](/docs/developers/rest/labels-to-print#post-label-queue) | Put labels on the print list |
| [`POST /label-queue/blank`](/docs/developers/rest/labels-to-print#post-label-queueblank) | Make codes for blank labels |
| [`DELETE /label-queue`](/docs/developers/rest/labels-to-print#delete-label-queue) | Take a label off the print list |
| [`POST /label-queue/printed`](/docs/developers/rest/labels-to-print#post-label-queueprinted) | Say that labels were printed |

### [Pictures of gear](/docs/developers/rest/pictures-of-gear)

| Address | What it does |
| --- | --- |
| [`GET /models/{id}/pictures`](/docs/developers/rest/pictures-of-gear#get-modelsidpictures) | A model’s pictures |
| [`POST /models/{id}/pictures`](/docs/developers/rest/pictures-of-gear#post-modelsidpictures) | Add a picture to a model |
| [`PATCH /models/{id}/pictures`](/docs/developers/rest/pictures-of-gear#patch-modelsidpictures) | Choose a model’s main picture |
| [`DELETE /models/{id}/pictures`](/docs/developers/rest/pictures-of-gear#delete-modelsidpictures) | Take a picture off a model |
| [`GET /picture-sites`](/docs/developers/rest/pictures-of-gear#get-picture-sites) | The sites pictures may come from |
| [`PATCH /picture-sites`](/docs/developers/rest/pictures-of-gear#patch-picture-sites) | Set the sites pictures may come from |
| [`GET /picture-links`](/docs/developers/rest/pictures-of-gear#get-picture-links) | Pictures asked for by their links |
| [`POST /picture-links`](/docs/developers/rest/pictures-of-gear#post-picture-links) | Ask for a picture by its link |
| [`POST /picture-links/{id}/retry`](/docs/developers/rest/pictures-of-gear#post-picture-linksidretry) | Try a link that failed again |
| [`DELETE /picture-links/{id}`](/docs/developers/rest/pictures-of-gear#delete-picture-linksid) | Give up on a link |
| [`GET /kit-models/{id}/pictures`](/docs/developers/rest/pictures-of-gear#get-kit-modelsidpictures) | A kit model’s pictures |
| [`POST /kit-models/{id}/pictures`](/docs/developers/rest/pictures-of-gear#post-kit-modelsidpictures) | Add a picture to a kit model |
| [`PATCH /kit-models/{id}/pictures`](/docs/developers/rest/pictures-of-gear#patch-kit-modelsidpictures) | Choose a kit model’s main picture |
| [`DELETE /kit-models/{id}/pictures`](/docs/developers/rest/pictures-of-gear#delete-kit-modelsidpictures) | Take a picture off a kit model |

### [A visitor signs in](/docs/developers/rest/a-visitor-signs-in)

| Address | What it does |
| --- | --- |
| [`POST /shop/sign-in`](/docs/developers/rest/a-visitor-signs-in#post-shopsign-in) | Email a customer a sign-in link |
| [`POST /shop/session`](/docs/developers/rest/a-visitor-signs-in#post-shopsession) | Sign in with the code from the link |
| [`DELETE /shop/session`](/docs/developers/rest/a-visitor-signs-in#delete-shopsession) | Sign out |
| [`GET /shop/me`](/docs/developers/rest/a-visitor-signs-in#get-shopme) | Who is signed in |
| [`PATCH /shop/me`](/docs/developers/rest/a-visitor-signs-in#patch-shopme) | Change their name or phone |
| [`POST /shop/me/email`](/docs/developers/rest/a-visitor-signs-in#post-shopmeemail) | Ask to use another email address |
| [`GET /shop/me/rentals`](/docs/developers/rest/a-visitor-signs-in#get-shopmerentals) | Their rentals |
| [`POST /shop/me/rentals/{id}/more-time`](/docs/developers/rest/a-visitor-signs-in#post-shopmerentalsidmore-time) | Ask to keep a rental longer |
| [`DELETE /shop/me/rentals/{id}/more-time`](/docs/developers/rest/a-visitor-signs-in#delete-shopmerentalsidmore-time) | Take back asking for more time |
| [`GET /shop/me/documents`](/docs/developers/rest/a-visitor-signs-in#get-shopmedocuments) | Their invoices and quotes |
| [`POST /shop/me/quotes/{id}/accept`](/docs/developers/rest/a-visitor-signs-in#post-shopmequotesidaccept) | Accept a quote |
| [`GET /shop/me/certificates`](/docs/developers/rest/a-visitor-signs-in#get-shopmecertificates) | Their certificates of insurance |
| [`POST /shop/me/certificates`](/docs/developers/rest/a-visitor-signs-in#post-shopmecertificates) | Send a certificate of insurance |

### [The shop’s orders and pages](/docs/developers/rest/the-shops-orders-and-pages)

| Address | What it does |
| --- | --- |
| [`GET /shop-orders`](/docs/developers/rest/the-shops-orders-and-pages#get-shop-orders) | List the shop’s orders |
| [`GET /shop-orders/{id}`](/docs/developers/rest/the-shops-orders-and-pages#get-shop-ordersid) | One order of the shop |
| [`GET /shop-requests`](/docs/developers/rest/the-shops-orders-and-pages#get-shop-requests) | List requests that wait for your yes |
| [`GET /shop-requests/{id}`](/docs/developers/rest/the-shops-orders-and-pages#get-shop-requestsid) | One request |
| [`GET /shop-searches`](/docs/developers/rest/the-shops-orders-and-pages#get-shop-searches) | What visitors searched for and didn’t find |
| [`GET /shop-people`](/docs/developers/rest/the-shops-orders-and-pages#get-shop-people) | List the people on the shop’s About page |
| [`GET /shop-places`](/docs/developers/rest/the-shops-orders-and-pages#get-shop-places) | List the places on the shop’s Locations page |
| [`POST /shop-orders/{id}/confirm`](/docs/developers/rest/the-shops-orders-and-pages#post-shop-ordersidconfirm) | Confirm a shop order that waits |
| [`POST /shop-orders/{id}/decline`](/docs/developers/rest/the-shops-orders-and-pages#post-shop-ordersiddecline) | Decline a shop order that waits |
| [`POST /shop-orders/{id}/keep`](/docs/developers/rest/the-shops-orders-and-pages#post-shop-ordersidkeep) | Keep a shop order’s gear, paid or not |
| [`POST /shop-orders/{id}/sorted`](/docs/developers/rest/the-shops-orders-and-pages#post-shop-ordersidsorted) | Say a late payment is sorted out |
| [`POST /shop-requests/{id}/book`](/docs/developers/rest/the-shops-orders-and-pages#post-shop-requestsidbook) | Book a shop request |
| [`POST /shop-requests/{id}/refuse`](/docs/developers/rest/the-shops-orders-and-pages#post-shop-requestsidrefuse) | Turn a shop request down |
| [`POST /shop-listing`](/docs/developers/rest/the-shops-orders-and-pages#post-shop-listing) | Put gear on the shop, or change its words |
| [`POST /shop-listing/remove`](/docs/developers/rest/the-shops-orders-and-pages#post-shop-listingremove) | Take gear off the shop |
| [`POST /shop-people`](/docs/developers/rest/the-shops-orders-and-pages#post-shop-people) | Add somebody to the shop’s About page |
| [`POST /shop-people/{id}/remove`](/docs/developers/rest/the-shops-orders-and-pages#post-shop-peopleidremove) | Take somebody off the About page |
| [`POST /shop-places`](/docs/developers/rest/the-shops-orders-and-pages#post-shop-places) | Add a place to the shop’s Locations page |
| [`POST /shop-places/{id}/remove`](/docs/developers/rest/the-shops-orders-and-pages#post-shop-placesidremove) | Take a place off the Locations page |

### [The shop](/docs/developers/rest/the-shop)

| Address | What it does |
| --- | --- |
| [`GET /shop/products`](/docs/developers/rest/the-shop#get-shopproducts) | What is on the shop, with prices |
| [`GET /shop/info`](/docs/developers/rest/the-shop#get-shopinfo) | The shop itself: its name, times, places and rules |
| [`POST /shop/cart`](/docs/developers/rest/the-shop#post-shopcart) | Start a cart |
| [`GET /shop/cart`](/docs/developers/rest/the-shop#get-shopcart) | What is in a cart, with prices |
| [`PATCH /shop/cart`](/docs/developers/rest/the-shop#patch-shopcart) | Change a cart’s dates or gear |
| [`POST /shop/checkout`](/docs/developers/rest/the-shop#post-shopcheckout) | Place the order |
| [`POST /shop/confirm`](/docs/developers/rest/the-shop#post-shopconfirm) | Confirm an order from the emailed link |
| [`GET /shop/order`](/docs/developers/rest/the-shop#get-shoporder) | How an order stands |

### [Checking out and in](/docs/developers/rest/checking-out-and-in)

| Address | What it does |
| --- | --- |
| [`POST /bookings/{id}/check-out`](/docs/developers/rest/checking-out-and-in#post-bookingsidcheck-out) | Check one thing out on a booking |
| [`POST /bookings/{id}/count-out`](/docs/developers/rest/checking-out-and-in#post-bookingsidcount-out) | Count pieces out on a booking’s line |
| [`POST /check-in`](/docs/developers/rest/checking-out-and-in#post-check-in) | Check one thing in |
| [`POST /bookings/{id}/count-in`](/docs/developers/rest/checking-out-and-in#post-bookingsidcount-in) | Count pieces back in on a booking’s line |

### [Packages](/docs/developers/rest/packages)

| Address | What it does |
| --- | --- |
| [`GET /packages`](/docs/developers/rest/packages#get-packages) | List packages |
| [`GET /packages/{id}`](/docs/developers/rest/packages#get-packagesid) | One package, with its gear |
| [`POST /packages`](/docs/developers/rest/packages#post-packages) | Make a package |
| [`POST /packages/{id}/gear`](/docs/developers/rest/packages#post-packagesidgear) | Set how many of something are in a package |
| [`POST /packages/{id}/gear/remove`](/docs/developers/rest/packages#post-packagesidgearremove) | Take gear out of a package |
| [`DELETE /packages/{id}`](/docs/developers/rest/packages#delete-packagesid) | Remove a package |
| [`POST /bookings/{id}/packages`](/docs/developers/rest/packages#post-bookingsidpackages) | Put a package on a booking |
| [`POST /bookings/{id}/packages/remove`](/docs/developers/rest/packages#post-bookingsidpackagesremove) | Take a package off a booking |

### [Tasks](/docs/developers/rest/tasks)

| Address | What it does |
| --- | --- |
| [`GET /tasks`](/docs/developers/rest/tasks#get-tasks) | List tasks |
| [`GET /tasks/{id}`](/docs/developers/rest/tasks#get-tasksid) | One task |
| [`POST /tasks`](/docs/developers/rest/tasks#post-tasks) | Add a task |
| [`PATCH /tasks/{id}`](/docs/developers/rest/tasks#patch-tasksid) | Change a task, or give it to somebody |
| [`POST /tasks/{id}/done`](/docs/developers/rest/tasks#post-tasksiddone) | Tick a task done |
| [`POST /tasks/{id}/reopen`](/docs/developers/rest/tasks#post-tasksidreopen) | Open a task again |
| [`DELETE /tasks/{id}`](/docs/developers/rest/tasks#delete-tasksid) | Remove a task |

### [Keywords](/docs/developers/rest/keywords)

| Address | What it does |
| --- | --- |
| [`GET /keywords`](/docs/developers/rest/keywords#get-keywords) | List keywords |
| [`GET /keywords/{id}`](/docs/developers/rest/keywords#get-keywordsid) | One keyword |
| [`GET /keyword-uses`](/docs/developers/rest/keywords#get-keyword-uses) | What has a keyword, or which keywords a record has |
| [`POST /keywords`](/docs/developers/rest/keywords#post-keywords) | Make a keyword |
| [`PATCH /keywords/{id}`](/docs/developers/rest/keywords#patch-keywordsid) | Change a keyword, or put it in a set |
| [`DELETE /keywords/{id}`](/docs/developers/rest/keywords#delete-keywordsid) | Delete a keyword |
| [`POST /keywords/put`](/docs/developers/rest/keywords#post-keywordsput) | Put a keyword on a record |
| [`POST /keywords/take`](/docs/developers/rest/keywords#post-keywordstake) | Take a keyword off a record |

### [Asking the AI model](/docs/developers/rest/asking-the-ai-model)

| Address | What it does |
| --- | --- |
| [`POST /ai/ask`](/docs/developers/rest/asking-the-ai-model#post-aiask) | Ask the AI |
| [`POST /ai/check`](/docs/developers/rest/asking-the-ai-model#post-aicheck) | Is it true? Ask the AI |
| [`POST /ai/classify`](/docs/developers/rest/asking-the-ai-model#post-aiclassify) | Sort some words with the AI |
| [`POST /ai/find-gear`](/docs/developers/rest/asking-the-ai-model#post-aifind-gear) | Find the gear some words ask for |
| [`POST /ai/drafts`](/docs/developers/rest/asking-the-ai-model#post-aidrafts) | Draft a booking from what somebody wrote |

### [Projects and deliveries](/docs/developers/rest/projects-and-deliveries)

| Address | What it does |
| --- | --- |
| [`GET /projects/{id}/result`](/docs/developers/rest/projects-and-deliveries#get-projectsidresult) | What a project brought in and what it cost |
| [`GET /projects`](/docs/developers/rest/projects-and-deliveries#get-projects) | List projects |
| [`GET /projects/{id}`](/docs/developers/rest/projects-and-deliveries#get-projectsid) | One project, with its jobs |
| [`GET /deliveries`](/docs/developers/rest/projects-and-deliveries#get-deliveries) | List deliveries and collections |
| [`GET /deliveries/{id}`](/docs/developers/rest/projects-and-deliveries#get-deliveriesid) | One delivery |
| [`GET /project-services`](/docs/developers/rest/projects-and-deliveries#get-project-services) | List the services a project can have |
| [`POST /projects`](/docs/developers/rest/projects-and-deliveries#post-projects) | Make a project |
| [`PATCH /projects/{id}`](/docs/developers/rest/projects-and-deliveries#patch-projectsid) | Change a project |
| [`POST /projects/{id}/status`](/docs/developers/rest/projects-and-deliveries#post-projectsidstatus) | Change a project’s status |
| [`POST /projects/{id}/jobs`](/docs/developers/rest/projects-and-deliveries#post-projectsidjobs) | Book gear for a project |
| [`POST /projects/{id}/bookings`](/docs/developers/rest/projects-and-deliveries#post-projectsidbookings) | Put a booking on a project |
| [`POST /projects/{id}/bookings/take-off`](/docs/developers/rest/projects-and-deliveries#post-projectsidbookingstake-off) | Take a booking off a project |
| [`POST /projects/{id}/services`](/docs/developers/rest/projects-and-deliveries#post-projectsidservices) | Add a service to a project |
| [`POST /project-services`](/docs/developers/rest/projects-and-deliveries#post-project-services) | Add a service to the list |
| [`POST /project-services/{id}/price`](/docs/developers/rest/projects-and-deliveries#post-project-servicesidprice) | Change a service’s price |
| [`POST /projects/{id}/costs`](/docs/developers/rest/projects-and-deliveries#post-projectsidcosts) | Write down a cost of a project |
| [`POST /bookings/{id}/deliveries`](/docs/developers/rest/projects-and-deliveries#post-bookingsiddeliveries) | Plan a delivery or a collection |
| [`POST /deliveries/{id}/done`](/docs/developers/rest/projects-and-deliveries#post-deliveriesiddone) | Mark a delivery done |
| [`POST /deliveries/{id}/cancel`](/docs/developers/rest/projects-and-deliveries#post-deliveriesidcancel) | Take a delivery off the plan |
| [`POST /projects/{id}/close`](/docs/developers/rest/projects-and-deliveries#post-projectsidclose) | Close and lock a project |
| [`POST /projects/{id}/reopen`](/docs/developers/rest/projects-and-deliveries#post-projectsidreopen) | Reopen a closed project |

### [Bookings](/docs/developers/rest/bookings)

| Address | What it does |
| --- | --- |
| [`GET /today`](/docs/developers/rest/bookings#get-today) | A day at the counter |
| [`GET /bookings`](/docs/developers/rest/bookings#get-bookings) | List bookings |
| [`GET /bookings/{id}`](/docs/developers/rest/bookings#get-bookingsid) | One booking |
| [`GET /out`](/docs/developers/rest/bookings#get-out) | What is out now, and who has it |
| [`GET /bookings/{id}/gear`](/docs/developers/rest/bookings#get-bookingsidgear) | What went out on a booking, and what is back |
| [`GET /bookings/{id}/list`](/docs/developers/rest/bookings#get-bookingsidlist) | A booking’s pull, checkout or still-out list |
| [`POST /bookings`](/docs/developers/rest/bookings#post-bookings) | Make a booking |
| [`PATCH /bookings/{id}`](/docs/developers/rest/bookings#patch-bookingsid) | Change when a booking is due back, or its note |
| [`POST /bookings/{id}/lines`](/docs/developers/rest/bookings#post-bookingsidlines) | Set how many of something are on a booking |
| [`POST /bookings/{id}/reopen`](/docs/developers/rest/bookings#post-bookingsidreopen) | Put a cancelled booking back |
| [`POST /bookings/{id}/cancel`](/docs/developers/rest/bookings#post-bookingsidcancel) | Cancel a booking |
| [`POST /bookings/{id}/ready`](/docs/developers/rest/bookings#post-bookingsidready) | Get gear ready before a pickup |
| [`POST /bookings/{id}/put-back`](/docs/developers/rest/bookings#post-bookingsidput-back) | Take something off what is set aside |
| [`POST /bookings/{id}/hand-over`](/docs/developers/rest/bookings#post-bookingsidhand-over) | Hand over everything that is ready |
| [`POST /bookings/{id}/dropped-off`](/docs/developers/rest/bookings#post-bookingsiddropped-off) | Say that gear was dropped off and isn’t scanned yet |
| [`POST /bookings/{id}/crew/move`](/docs/developers/rest/bookings#post-bookingsidcrewmove) | Move the crew along with a booking that moved |
| [`POST /bookings/{id}/crew/keep`](/docs/developers/rest/bookings#post-bookingsidcrewkeep) | Keep the crew’s times on a booking that moved |
| [`POST /bookings/{id}/checkout-agreement/link`](/docs/developers/rest/bookings#post-bookingsidcheckout-agreementlink) | Make a link to sign a booking’s checkout agreement on one’s own phone |
| [`GET /bookings/{id}/checkout-agreement`](/docs/developers/rest/bookings#get-bookingsidcheckout-agreement) | A booking’s signed checkout agreement |
| [`GET /bookings/{id}/checkout-agreement-to-sign`](/docs/developers/rest/bookings#get-bookingsidcheckout-agreement-to-sign) | A booking’s checkout agreement to sign on paper |
| [`GET /bookings/{id}/delivery-note`](/docs/developers/rest/bookings#get-bookingsiddelivery-note) | A booking’s delivery note |

### [Borrowers](/docs/developers/rest/borrowers)

| Address | What it does |
| --- | --- |
| [`DELETE /borrowers/{id}`](/docs/developers/rest/borrowers#delete-borrowersid) | Delete a borrower with no history |
| [`GET /borrowers`](/docs/developers/rest/borrowers#get-borrowers) | List borrowers |
| [`GET /borrowers/{id}`](/docs/developers/rest/borrowers#get-borrowersid) | One borrower |
| [`GET /borrowers/{id}/booking-steps`](/docs/developers/rest/borrowers#get-borrowersidbooking-steps) | What somebody needs before they can book |
| [`POST /borrowers`](/docs/developers/rest/borrowers#post-borrowers) | Add a borrower |
| [`PATCH /borrowers/{id}`](/docs/developers/rest/borrowers#patch-borrowersid) | Change a borrower |
| [`POST /borrowers/{id}/remove-details`](/docs/developers/rest/borrowers#post-borrowersidremove-details) | Remove somebody’s details for good |

### [Holds and strikes](/docs/developers/rest/holds-and-strikes)

| Address | What it does |
| --- | --- |
| [`GET /holds`](/docs/developers/rest/holds-and-strikes#get-holds) | List holds |
| [`GET /holds/{id}`](/docs/developers/rest/holds-and-strikes#get-holdsid) | One hold |
| [`GET /strikes`](/docs/developers/rest/holds-and-strikes#get-strikes) | List strikes |
| [`POST /holds`](/docs/developers/rest/holds-and-strikes#post-holds) | Put somebody on hold |
| [`POST /holds/{id}/lift`](/docs/developers/rest/holds-and-strikes#post-holdsidlift) | Lift a hold |
| [`POST /strikes`](/docs/developers/rest/holds-and-strikes#post-strikes) | Add a strike |
| [`POST /strikes/{id}/remove`](/docs/developers/rest/holds-and-strikes#post-strikesidremove) | Remove a strike |

### [Handoffs](/docs/developers/rest/handoffs)

| Address | What it does |
| --- | --- |
| [`GET /handoffs`](/docs/developers/rest/handoffs#get-handoffs) | List handoffs |
| [`GET /handoffs/{id}`](/docs/developers/rest/handoffs#get-handoffsid) | One handoff |
| [`POST /handoffs`](/docs/developers/rest/handoffs#post-handoffs) | Ask to pass a booking on |
| [`POST /handoffs/{id}/approve`](/docs/developers/rest/handoffs#post-handoffsidapprove) | Approve a handoff |
| [`POST /handoffs/{id}/deny`](/docs/developers/rest/handoffs#post-handoffsiddeny) | Turn a handoff down |
| [`POST /handoffs/{id}/cancel`](/docs/developers/rest/handoffs#post-handoffsidcancel) | Cancel a handoff |
| [`POST /handoffs/{id}/hand-over`](/docs/developers/rest/handoffs#post-handoffsidhand-over) | Hand it over now |

### [Certifications](/docs/developers/rest/certifications)

| Address | What it does |
| --- | --- |
| [`GET /certifications`](/docs/developers/rest/certifications#get-certifications) | List certifications |
| [`GET /certification-grants`](/docs/developers/rest/certifications#get-certification-grants) | List who was granted what |
| [`POST /certifications`](/docs/developers/rest/certifications#post-certifications) | Add a certification |
| [`POST /certification-grants`](/docs/developers/rest/certifications#post-certification-grants) | Grant somebody a certification |
| [`POST /certification-grants/{id}/revoke`](/docs/developers/rest/certifications#post-certification-grantsidrevoke) | Revoke a certification |

### [Insurance certificates](/docs/developers/rest/insurance-certificates)

| Address | What it does |
| --- | --- |
| [`GET /insurance-certificates`](/docs/developers/rest/insurance-certificates#get-insurance-certificates) | List insurance certificates |
| [`GET /insurance-certificates/{id}`](/docs/developers/rest/insurance-certificates#get-insurance-certificatesid) | One insurance certificate |
| [`POST /insurance-certificates`](/docs/developers/rest/insurance-certificates#post-insurance-certificates) | Add an insurance certificate |
| [`DELETE /insurance-certificates/{id}`](/docs/developers/rest/insurance-certificates#delete-insurance-certificatesid) | Remove an insurance certificate |

### [Companies and contacts](/docs/developers/rest/companies-and-contacts)

| Address | What it does |
| --- | --- |
| [`GET /companies`](/docs/developers/rest/companies-and-contacts#get-companies) | List companies |
| [`GET /companies/{id}`](/docs/developers/rest/companies-and-contacts#get-companiesid) | One company |
| [`GET /contacts`](/docs/developers/rest/companies-and-contacts#get-contacts) | List contacts |
| [`GET /contacts/{id}`](/docs/developers/rest/companies-and-contacts#get-contactsid) | One contact |
| [`GET /crm-notes`](/docs/developers/rest/companies-and-contacts#get-crm-notes) | List notes about companies and contacts |
| [`POST /companies`](/docs/developers/rest/companies-and-contacts#post-companies) | Add a company |
| [`PATCH /companies/{id}`](/docs/developers/rest/companies-and-contacts#patch-companiesid) | Change a company |
| [`POST /contacts`](/docs/developers/rest/companies-and-contacts#post-contacts) | Add a contact |
| [`PATCH /contacts/{id}`](/docs/developers/rest/companies-and-contacts#patch-contactsid) | Change a contact |
| [`POST /companies/{id}/notes`](/docs/developers/rest/companies-and-contacts#post-companiesidnotes) | Write a note about a company |
| [`POST /contacts/{id}/notes`](/docs/developers/rest/companies-and-contacts#post-contactsidnotes) | Write a note about a contact |
| [`DELETE /companies/{id}`](/docs/developers/rest/companies-and-contacts#delete-companiesid) | Delete a company for good |
| [`DELETE /contacts/{id}`](/docs/developers/rest/companies-and-contacts#delete-contactsid) | Delete a contact for good |

### [Deals](/docs/developers/rest/deals)

| Address | What it does |
| --- | --- |
| [`GET /deals`](/docs/developers/rest/deals#get-deals) | List deals |
| [`GET /deals/{id}`](/docs/developers/rest/deals#get-dealsid) | One deal |
| [`GET /deal-notes`](/docs/developers/rest/deals#get-deal-notes) | List notes about deals |
| [`GET /deal-links`](/docs/developers/rest/deals#get-deal-links) | List what came of deals |
| [`GET /deal-stages`](/docs/developers/rest/deals#get-deal-stages) | List the stages of a deal |
| [`POST /deals`](/docs/developers/rest/deals#post-deals) | Add a deal |
| [`PATCH /deals/{id}`](/docs/developers/rest/deals#patch-dealsid) | Change a deal |
| [`POST /deals/{id}/move`](/docs/developers/rest/deals#post-dealsidmove) | Move a deal to another stage |
| [`POST /deals/{id}/links`](/docs/developers/rest/deals#post-dealsidlinks) | Put a record on a deal |
| [`DELETE /deal-links/{id}`](/docs/developers/rest/deals#delete-deal-linksid) | Take a record off a deal |
| [`POST /deals/{id}/notes`](/docs/developers/rest/deals#post-dealsidnotes) | Write a note about a deal |
| [`DELETE /deals/{id}`](/docs/developers/rest/deals#delete-dealsid) | Delete a deal for good |
| [`POST /deal-stages`](/docs/developers/rest/deals#post-deal-stages) | Add a stage |
| [`PATCH /deal-stages/{id}`](/docs/developers/rest/deals#patch-deal-stagesid) | Rename a stage or move it |
| [`DELETE /deal-stages/{id}`](/docs/developers/rest/deals#delete-deal-stagesid) | Delete a stage |

### [Mail](/docs/developers/rest/mail)

| Address | What it does |
| --- | --- |
| [`GET /mailboxes`](/docs/developers/rest/mail#get-mailboxes) | List your mailboxes |
| [`GET /mailboxes/{id}/conversations`](/docs/developers/rest/mail#get-mailboxesidconversations) | List conversations in a mailbox |
| [`GET /mail/{id}`](/docs/developers/rest/mail#get-mailid) | Read a conversation |
| [`POST /mail/{id}/do`](/docs/developers/rest/mail#post-mailiddo) | Sort a conversation |
| [`POST /mailboxes/{id}/send`](/docs/developers/rest/mail#post-mailboxesidsend) | Send an email from your own address |
| [`POST /mail/{id}/answer`](/docs/developers/rest/mail#post-mailidanswer) | Answer an email |
| [`GET /mail/{id}/about`](/docs/developers/rest/mail#get-mailidabout) | What a conversation may be about |
| [`POST /mail/{id}/share`](/docs/developers/rest/mail#post-mailidshare) | Share a conversation with the team |
| [`GET /shared-mail`](/docs/developers/rest/mail#get-shared-mail) | List shared conversations |
| [`GET /shared-mail/{id}`](/docs/developers/rest/mail#get-shared-mailid) | Read a shared conversation |
| [`DELETE /shared-mail/{id}`](/docs/developers/rest/mail#delete-shared-mailid) | Stop sharing a conversation |

### [Invoices and payments](/docs/developers/rest/invoices-and-payments)

| Address | What it does |
| --- | --- |
| [`GET /payment-methods`](/docs/developers/rest/invoices-and-payments#get-payment-methods) | List the ways to pay at the counter |
| [`GET /invoices`](/docs/developers/rest/invoices-and-payments#get-invoices) | List invoices |
| [`GET /invoices/{id}`](/docs/developers/rest/invoices-and-payments#get-invoicesid) | One invoice, with its lines |
| [`GET /receipts`](/docs/developers/rest/invoices-and-payments#get-receipts) | List counter receipts |
| [`GET /receipts/{id}/pdf`](/docs/developers/rest/invoices-and-payments#get-receiptsidpdf) | A counter receipt’s PDF |
| [`GET /invoices/{id}/pdf`](/docs/developers/rest/invoices-and-payments#get-invoicesidpdf) | An invoice’s PDF |
| [`GET /invoices/{id}/proforma-pdf`](/docs/developers/rest/invoices-and-payments#get-invoicesidproforma-pdf) | A proforma’s PDF |
| [`POST /invoices`](/docs/developers/rest/invoices-and-payments#post-invoices) | Make a booking’s invoice |
| [`POST /invoices/{id}/charges`](/docs/developers/rest/invoices-and-payments#post-invoicesidcharges) | Add a charge to a draft invoice |
| [`POST /invoices/{id}/charges/remove`](/docs/developers/rest/invoices-and-payments#post-invoicesidchargesremove) | Take a charge off a draft invoice |
| [`POST /invoices/{id}/recalculate`](/docs/developers/rest/invoices-and-payments#post-invoicesidrecalculate) | Work out a draft invoice again |
| [`POST /invoices/{id}/issue`](/docs/developers/rest/invoices-and-payments#post-invoicesidissue) | Issue an invoice |
| [`POST /invoices/{id}/email`](/docs/developers/rest/invoices-and-payments#post-invoicesidemail) | Email an open invoice to the customer |
| [`POST /invoices/{id}/payments`](/docs/developers/rest/invoices-and-payments#post-invoicesidpayments) | Write down a payment |
| [`POST /invoices/{id}/credit`](/docs/developers/rest/invoices-and-payments#post-invoicesidcredit) | Write a credit note |
| [`POST /invoices/{id}/void`](/docs/developers/rest/invoices-and-payments#post-invoicesidvoid) | Void an open invoice |
| [`POST /invoices/{id}/proforma`](/docs/developers/rest/invoices-and-payments#post-invoicesidproforma) | Make a proforma of a draft invoice |
| [`POST /invoices/{id}/payments/remove`](/docs/developers/rest/invoices-and-payments#post-invoicesidpaymentsremove) | Take a payment written down by mistake off an invoice |

### [Quotes and contracts](/docs/developers/rest/quotes-and-contracts)

| Address | What it does |
| --- | --- |
| [`GET /quotes`](/docs/developers/rest/quotes-and-contracts#get-quotes) | List quotes |
| [`GET /quotes/{id}`](/docs/developers/rest/quotes-and-contracts#get-quotesid) | One quote, with its lines |
| [`GET /contracts`](/docs/developers/rest/quotes-and-contracts#get-contracts) | List contracts |
| [`GET /contracts/{id}`](/docs/developers/rest/quotes-and-contracts#get-contractsid) | One contract |
| [`GET /quotes/{id}/pdf`](/docs/developers/rest/quotes-and-contracts#get-quotesidpdf) | A quote’s PDF |
| [`GET /contracts/{id}/pdf`](/docs/developers/rest/quotes-and-contracts#get-contractsidpdf) | A contract’s PDF |
| [`POST /quotes`](/docs/developers/rest/quotes-and-contracts#post-quotes) | Make a quote |
| [`POST /quotes/{id}/lines`](/docs/developers/rest/quotes-and-contracts#post-quotesidlines) | Add a line to a draft quote |
| [`POST /quotes/{id}/lines/remove`](/docs/developers/rest/quotes-and-contracts#post-quotesidlinesremove) | Take a line off a draft quote |
| [`POST /quotes/{id}/send`](/docs/developers/rest/quotes-and-contracts#post-quotesidsend) | Send a quote |
| [`POST /quotes/{id}/email`](/docs/developers/rest/quotes-and-contracts#post-quotesidemail) | Email a sent quote to the customer |
| [`PATCH /quotes/{id}`](/docs/developers/rest/quotes-and-contracts#patch-quotesid) | Change a draft quote’s dates and note |
| [`POST /quotes/{id}/accept`](/docs/developers/rest/quotes-and-contracts#post-quotesidaccept) | Say a customer accepted a quote |
| [`POST /quotes/{id}/decline`](/docs/developers/rest/quotes-and-contracts#post-quotesiddecline) | Say a customer declined a quote |
| [`POST /quotes/{id}/change-asked/done`](/docs/developers/rest/quotes-and-contracts#post-quotesidchange-askeddone) | Say a change asked for on a quote is dealt with |
| [`POST /quotes/{id}/booking`](/docs/developers/rest/quotes-and-contracts#post-quotesidbooking) | Link an accepted quote to a booking |
| [`POST /quotes/{id}/invoice`](/docs/developers/rest/quotes-and-contracts#post-quotesidinvoice) | Make the invoice of an accepted quote |
| [`POST /contracts`](/docs/developers/rest/quotes-and-contracts#post-contracts) | Make a contract |
| [`POST /contracts/{id}/signature`](/docs/developers/rest/quotes-and-contracts#post-contractsidsignature) | Write down that a customer signed a contract on paper |
| [`POST /contracts/{id}/change-asked/done`](/docs/developers/rest/quotes-and-contracts#post-contractsidchange-askeddone) | Say a change asked for on a contract is dealt with |
| [`POST /contracts/{id}/void`](/docs/developers/rest/quotes-and-contracts#post-contractsidvoid) | Void a contract |

### [Bills from suppliers](/docs/developers/rest/bills-from-suppliers)

| Address | What it does |
| --- | --- |
| [`GET /supplier-bills`](/docs/developers/rest/bills-from-suppliers#get-supplier-bills) | List bills from suppliers |
| [`GET /supplier-bills/{id}`](/docs/developers/rest/bills-from-suppliers#get-supplier-billsid) | One bill from a supplier |
| [`GET /supplier-bills/{id}/paper`](/docs/developers/rest/bills-from-suppliers#get-supplier-billsidpaper) | The paper kept with a supplier’s bill: a PDF, JPEG or PNG |
| [`POST /supplier-bills`](/docs/developers/rest/bills-from-suppliers#post-supplier-bills) | Write a supplier’s bill down |
| [`PATCH /supplier-bills/{id}`](/docs/developers/rest/bills-from-suppliers#patch-supplier-billsid) | Change a supplier’s bill |
| [`POST /supplier-bills/{id}/approve`](/docs/developers/rest/bills-from-suppliers#post-supplier-billsidapprove) | Approve a supplier’s bill |
| [`POST /supplier-bills/{id}/payments`](/docs/developers/rest/bills-from-suppliers#post-supplier-billsidpayments) | Write down that a supplier’s bill was paid |
| [`POST /supplier-bills/{id}/void`](/docs/developers/rest/bills-from-suppliers#post-supplier-billsidvoid) | Void a supplier’s bill |
| [`DELETE /supplier-bills/{id}`](/docs/developers/rest/bills-from-suppliers#delete-supplier-billsid) | Delete a supplier’s bill that is still a draft |

### [What bookings earn](/docs/developers/rest/what-bookings-earn)

| Address | What it does |
| --- | --- |
| [`GET /job-results`](/docs/developers/rest/what-bookings-earn#get-job-results) | What bookings earn |
| [`GET /job-results/{id}`](/docs/developers/rest/what-bookings-earn#get-job-resultsid) | What one booking earns |
| [`GET /gear-costs`](/docs/developers/rest/what-bookings-earn#get-gear-costs) | What a day of gear costs |
| [`GET /job-costs`](/docs/developers/rest/what-bookings-earn#get-job-costs) | Costs written on bookings by hand |
| [`GET /job-costs/{id}`](/docs/developers/rest/what-bookings-earn#get-job-costsid) | One cost written by hand |
| [`POST /gear-costs`](/docs/developers/rest/what-bookings-earn#post-gear-costs) | Say what a day of a model or a kind of kit costs |
| [`POST /gear-costs/fill`](/docs/developers/rest/what-bookings-earn#post-gear-costsfill) | Give gear without a cost a share of its day rate |
| [`POST /job-costs`](/docs/developers/rest/what-bookings-earn#post-job-costs) | Write another cost on a booking |
| [`DELETE /job-costs/{id}`](/docs/developers/rest/what-bookings-earn#delete-job-costsid) | Take off a cost written by hand |
| [`POST /job-results/{id}/todays-costs`](/docs/developers/rest/what-bookings-earn#post-job-resultsidtodays-costs) | Give a booking today’s gear costs |

### [Staff time on bookings](/docs/developers/rest/staff-time-on-bookings)

| Address | What it does |
| --- | --- |
| [`GET /booking-time`](/docs/developers/rest/staff-time-on-bookings#get-booking-time) | Staff time on bookings |
| [`GET /booking-time/{id}`](/docs/developers/rest/staff-time-on-bookings#get-booking-timeid) | One stretch of staff time |
| [`GET /staff-costs`](/docs/developers/rest/staff-time-on-bookings#get-staff-costs) | What an hour of each person costs |
| [`POST /booking-time/start`](/docs/developers/rest/staff-time-on-bookings#post-booking-timestart) | Start somebody’s timer on a booking |
| [`POST /booking-time/stop`](/docs/developers/rest/staff-time-on-bookings#post-booking-timestop) | Stop somebody’s timer |
| [`POST /booking-time`](/docs/developers/rest/staff-time-on-bookings#post-booking-time) | Write down staff time on a booking |
| [`PATCH /booking-time/{id}`](/docs/developers/rest/staff-time-on-bookings#patch-booking-timeid) | Put right how long something took |
| [`DELETE /booking-time/{id}`](/docs/developers/rest/staff-time-on-bookings#delete-booking-timeid) | Take staff time off a booking |
| [`POST /staff-costs`](/docs/developers/rest/staff-time-on-bookings#post-staff-costs) | Say what somebody costs |

### [Suppliers, subrentals and orders](/docs/developers/rest/suppliers-subrentals-and-orders)

| Address | What it does |
| --- | --- |
| [`GET /suppliers`](/docs/developers/rest/suppliers-subrentals-and-orders#get-suppliers) | List suppliers |
| [`GET /suppliers/{id}`](/docs/developers/rest/suppliers-subrentals-and-orders#get-suppliersid) | One supplier |
| [`GET /subrentals`](/docs/developers/rest/suppliers-subrentals-and-orders#get-subrentals) | List gear rented from others |
| [`GET /subrentals/{id}`](/docs/developers/rest/suppliers-subrentals-and-orders#get-subrentalsid) | One subrental |
| [`GET /purchase-orders`](/docs/developers/rest/suppliers-subrentals-and-orders#get-purchase-orders) | List purchase orders |
| [`GET /purchase-orders/{id}`](/docs/developers/rest/suppliers-subrentals-and-orders#get-purchase-ordersid) | One purchase order, with its lines |
| [`GET /purchase-orders/{id}/pdf`](/docs/developers/rest/suppliers-subrentals-and-orders#get-purchase-ordersidpdf) | A purchase order’s PDF |
| [`POST /purchase-orders/{id}/approve`](/docs/developers/rest/suppliers-subrentals-and-orders#post-purchase-ordersidapprove) | Approve a purchase order |
| [`POST /purchase-orders/{id}/reopen`](/docs/developers/rest/suppliers-subrentals-and-orders#post-purchase-ordersidreopen) | Open an approved purchase order again |
| [`POST /purchase-orders/{id}/receive-part`](/docs/developers/rest/suppliers-subrentals-and-orders#post-purchase-ordersidreceive-part) | Take part of a purchase order in |
| [`POST /purchase-orders/{id}/close`](/docs/developers/rest/suppliers-subrentals-and-orders#post-purchase-ordersidclose) | Say the rest of a purchase order isn’t coming |
| [`POST /suppliers`](/docs/developers/rest/suppliers-subrentals-and-orders#post-suppliers) | Add a supplier |
| [`PATCH /suppliers/{id}`](/docs/developers/rest/suppliers-subrentals-and-orders#patch-suppliersid) | Change a supplier |
| [`POST /subrentals`](/docs/developers/rest/suppliers-subrentals-and-orders#post-subrentals) | Rent gear from a supplier |
| [`POST /subrentals/{id}/receive`](/docs/developers/rest/suppliers-subrentals-and-orders#post-subrentalsidreceive) | Take a subrental in |
| [`POST /subrentals/{id}/return`](/docs/developers/rest/suppliers-subrentals-and-orders#post-subrentalsidreturn) | Send a subrental back |
| [`POST /subrentals/{id}/cancel`](/docs/developers/rest/suppliers-subrentals-and-orders#post-subrentalsidcancel) | Cancel a subrental |
| [`POST /purchase-orders`](/docs/developers/rest/suppliers-subrentals-and-orders#post-purchase-orders) | Start a purchase order |
| [`POST /purchase-orders/{id}/lines`](/docs/developers/rest/suppliers-subrentals-and-orders#post-purchase-ordersidlines) | Add a line to a purchase order |
| [`POST /purchase-orders/{id}/lines/booking`](/docs/developers/rest/suppliers-subrentals-and-orders#post-purchase-ordersidlinesbooking) | Say which booking a line of a purchase order is for |
| [`POST /purchase-orders/{id}/lines/remove`](/docs/developers/rest/suppliers-subrentals-and-orders#post-purchase-ordersidlinesremove) | Take a line off a purchase order |
| [`POST /purchase-orders/{id}/send`](/docs/developers/rest/suppliers-subrentals-and-orders#post-purchase-ordersidsend) | Mark a purchase order sent |
| [`POST /purchase-orders/{id}/receive`](/docs/developers/rest/suppliers-subrentals-and-orders#post-purchase-ordersidreceive) | Take a purchase order in |
| [`POST /purchase-orders/{id}/paid`](/docs/developers/rest/suppliers-subrentals-and-orders#post-purchase-ordersidpaid) | Mark a purchase order paid |
| [`POST /purchase-orders/{id}/cancel`](/docs/developers/rest/suppliers-subrentals-and-orders#post-purchase-ordersidcancel) | Cancel a purchase order |

### [Audits](/docs/developers/rest/audits)

| Address | What it does |
| --- | --- |
| [`GET /audits`](/docs/developers/rest/audits#get-audits) | List audits |
| [`GET /audits/{id}`](/docs/developers/rest/audits#get-auditsid) | One audit |
| [`GET /audit-results`](/docs/developers/rest/audits#get-audit-results) | What closed audits found |
| [`GET /audit-plans`](/docs/developers/rest/audits#get-audit-plans) | What is counted regularly |
| [`POST /audits`](/docs/developers/rest/audits#post-audits) | Start an audit |
| [`POST /audits/{id}/scan`](/docs/developers/rest/audits#post-auditsidscan) | Scan one label into an audit |
| [`POST /audits/{id}/close`](/docs/developers/rest/audits#post-auditsidclose) | Close an audit |
| [`POST /audit-plans`](/docs/developers/rest/audits#post-audit-plans) | Count something regularly |
| [`POST /audit-plans/{id}/start`](/docs/developers/rest/audits#post-audit-plansidstart) | Start a regular audit |
| [`POST /audit-plans/{id}/stop`](/docs/developers/rest/audits#post-audit-plansidstop) | Stop counting it regularly |

### [Rooms](/docs/developers/rest/rooms)

| Address | What it does |
| --- | --- |
| [`GET /rooms`](/docs/developers/rest/rooms#get-rooms) | List rooms |
| [`GET /rooms/{id}`](/docs/developers/rest/rooms#get-roomsid) | One room |
| [`GET /room-bookings`](/docs/developers/rest/rooms#get-room-bookings) | List room bookings and requests |
| [`GET /room-bookings/{id}`](/docs/developers/rest/rooms#get-room-bookingsid) | One room booking |
| [`POST /room-bookings`](/docs/developers/rest/rooms#post-room-bookings) | Ask for a room |
| [`POST /room-bookings/{id}/approve`](/docs/developers/rest/rooms#post-room-bookingsidapprove) | Say yes to a room request |
| [`POST /room-bookings/{id}/deny`](/docs/developers/rest/rooms#post-room-bookingsiddeny) | Turn a room request down |
| [`POST /room-bookings/{id}/cancel`](/docs/developers/rest/rooms#post-room-bookingsidcancel) | Cancel a room booking |
| [`POST /rooms`](/docs/developers/rest/rooms#post-rooms) | Add a room |
| [`PATCH /rooms/{id}`](/docs/developers/rest/rooms#patch-roomsid) | Change a room’s name or notes |
| [`POST /rooms/{id}/in-use`](/docs/developers/rest/rooms#post-roomsidin-use) | Take a room out of use, or put it back |
| [`DELETE /rooms/{id}`](/docs/developers/rest/rooms#delete-roomsid) | Delete a room nobody ever booked |

### [Crew](/docs/developers/rest/crew)

| Address | What it does |
| --- | --- |
| [`GET /crew-places`](/docs/developers/rest/crew#get-crew-places) | List places for crew on bookings |
| [`GET /crew-places/{id}`](/docs/developers/rest/crew#get-crew-placesid) | One place |
| [`GET /crew`](/docs/developers/rest/crew#get-crew) | List the crew |
| [`GET /crew/{id}`](/docs/developers/rest/crew#get-crewid) | One of the crew |
| [`GET /crew-asks`](/docs/developers/rest/crew#get-crew-asks) | List who was asked and what they said |
| [`GET /crew-away`](/docs/developers/rest/crew#get-crew-away) | List days people are away |
| [`GET /crew-costs`](/docs/developers/rest/crew#get-crew-costs) | List what places cost and bring in |
| [`GET /crew-costs/{id}`](/docs/developers/rest/crew#get-crew-costsid) | What one place costs |
| [`GET /crew-pay`](/docs/developers/rest/crew#get-crew-pay) | List what people usually get |
| [`POST /crew`](/docs/developers/rest/crew#post-crew) | Add a freelancer or a company |
| [`POST /crew/staff`](/docs/developers/rest/crew#post-crewstaff) | Put somebody on staff on the crew list |
| [`PATCH /crew/{id}`](/docs/developers/rest/crew#patch-crewid) | Change somebody on the crew |
| [`DELETE /crew/{id}`](/docs/developers/rest/crew#delete-crewid) | Take somebody off the crew list |
| [`POST /crew/{id}/away`](/docs/developers/rest/crew#post-crewidaway) | Write days somebody is away |
| [`DELETE /crew-away/{id}`](/docs/developers/rest/crew#delete-crew-awayid) | Take days away off again |
| [`POST /crew-places`](/docs/developers/rest/crew#post-crew-places) | Add places for crew to a booking |
| [`PATCH /crew-places/{id}`](/docs/developers/rest/crew#patch-crew-placesid) | Change a place |
| [`DELETE /crew-places/{id}`](/docs/developers/rest/crew#delete-crew-placesid) | Take a place off a booking |
| [`POST /crew-places/{id}/ask`](/docs/developers/rest/crew#post-crew-placesidask) | Ask somebody for a place |
| [`POST /crew-asks/{id}/stop`](/docs/developers/rest/crew#post-crew-asksidstop) | Take a question back |
| [`POST /crew-places/{id}/person`](/docs/developers/rest/crew#post-crew-placesidperson) | Put somebody on a place |
| [`DELETE /crew-places/{id}/person`](/docs/developers/rest/crew#delete-crew-placesidperson) | Take somebody off a place |
| [`POST /crew-asks/{id}/yes`](/docs/developers/rest/crew#post-crew-asksidyes) | Say yes to a job |
| [`POST /crew-asks/{id}/no`](/docs/developers/rest/crew#post-crew-asksidno) | Say no to a job |
| [`POST /crew-places/{id}/leave`](/docs/developers/rest/crew#post-crew-placesidleave) | Say one can’t come after all |
| [`PATCH /crew-costs/{id}`](/docs/developers/rest/crew#patch-crew-costsid) | Set what a place costs and brings in |
| [`PATCH /crew-pay/{id}`](/docs/developers/rest/crew#patch-crew-payid) | Set what somebody usually gets |

### [Vehicles](/docs/developers/rest/vehicles)

| Address | What it does |
| --- | --- |
| [`GET /vehicles`](/docs/developers/rest/vehicles#get-vehicles) | List vehicles |
| [`GET /vehicles/{id}`](/docs/developers/rest/vehicles#get-vehiclesid) | One vehicle |
| [`GET /vehicle-trips`](/docs/developers/rest/vehicles#get-vehicle-trips) | List trips |
| [`GET /vehicle-trips/{id}`](/docs/developers/rest/vehicles#get-vehicle-tripsid) | One trip |
| [`GET /vehicle-papers`](/docs/developers/rest/vehicles#get-vehicle-papers) | List papers and the day each runs out |
| [`GET /vehicle-costs`](/docs/developers/rest/vehicles#get-vehicle-costs) | List services, fuel and other costs |
| [`GET /vehicle-blocks`](/docs/developers/rest/vehicles#get-vehicle-blocks) | List times vehicles are kept off the road |
| [`POST /vehicles`](/docs/developers/rest/vehicles#post-vehicles) | Add a vehicle |
| [`PATCH /vehicles/{id}`](/docs/developers/rest/vehicles#patch-vehiclesid) | Change a vehicle |
| [`DELETE /vehicles/{id}`](/docs/developers/rest/vehicles#delete-vehiclesid) | Stop keeping a kit as a vehicle |
| [`POST /vehicles/{id}/loadouts`](/docs/developers/rest/vehicles#post-vehiclesidloadouts) | Offer a package as a loadout |
| [`POST /vehicles/{id}/loadouts/stop`](/docs/developers/rest/vehicles#post-vehiclesidloadoutsstop) | Stop offering a loadout |
| [`POST /vehicles/{id}/papers`](/docs/developers/rest/vehicles#post-vehiclesidpapers) | Write a paper with the day it runs out |
| [`POST /vehicles/{id}/costs`](/docs/developers/rest/vehicles#post-vehiclesidcosts) | Write down a service, fuel or another cost |
| [`POST /vehicles/{id}/blocks`](/docs/developers/rest/vehicles#post-vehiclesidblocks) | Keep a vehicle off the road for a time |
| [`DELETE /vehicle-papers/{id}`](/docs/developers/rest/vehicles#delete-vehicle-papersid) | Remove a paper |
| [`DELETE /vehicle-costs/{id}`](/docs/developers/rest/vehicles#delete-vehicle-costsid) | Remove a line from a vehicle’s log |
| [`DELETE /vehicle-blocks/{id}`](/docs/developers/rest/vehicles#delete-vehicle-blocksid) | Let a vehicle be booked then again |
| [`POST /vehicle-trips`](/docs/developers/rest/vehicles#post-vehicle-trips) | Write who drives and what the dial says |

### [Time off and when people can work](/docs/developers/rest/time-off-and-when-people-can-work)

| Address | What it does |
| --- | --- |
| [`GET /time-off/balances`](/docs/developers/rest/time-off-and-when-people-can-work#get-time-offbalances) | How many days of vacation everybody has left |
| [`GET /staff/{id}/availability`](/docs/developers/rest/time-off-and-when-people-can-work#get-staffidavailability) | When somebody can work |
| [`POST /staff/{id}/availability`](/docs/developers/rest/time-off-and-when-people-can-work#post-staffidavailability) | Say when somebody can work |
| [`GET /time-off`](/docs/developers/rest/time-off-and-when-people-can-work#get-time-off) | List time off |
| [`GET /time-off/{id}`](/docs/developers/rest/time-off-and-when-people-can-work#get-time-offid) | One request for time off |
| [`POST /time-off`](/docs/developers/rest/time-off-and-when-people-can-work#post-time-off) | Ask for time off |
| [`POST /time-off/{id}/approve`](/docs/developers/rest/time-off-and-when-people-can-work#post-time-offidapprove) | Approve time off |
| [`POST /time-off/{id}/decline`](/docs/developers/rest/time-off-and-when-people-can-work#post-time-offiddecline) | Decline time off |
| [`POST /time-off/{id}/cancel`](/docs/developers/rest/time-off-and-when-people-can-work#post-time-offidcancel) | Take time off back |

### [The staffing schedule](/docs/developers/rest/the-staffing-schedule)

| Address | What it does |
| --- | --- |
| [`GET /schedule`](/docs/developers/rest/the-staffing-schedule#get-schedule) | List the published schedule |
| [`POST /schedule`](/docs/developers/rest/the-staffing-schedule#post-schedule) | Put a shift on the schedule |
| [`DELETE /schedule/{id}`](/docs/developers/rest/the-staffing-schedule#delete-scheduleid) | Take a shift off the schedule |
| [`POST /schedule/{id}/give`](/docs/developers/rest/the-staffing-schedule#post-scheduleidgive) | Give a shift to somebody else |
| [`POST /schedule/publish`](/docs/developers/rest/the-staffing-schedule#post-schedulepublish) | Publish the schedule |

### [Closed days](/docs/developers/rest/closed-days)

| Address | What it does |
| --- | --- |
| [`GET /closures`](/docs/developers/rest/closed-days#get-closures) | List the days you are closed |
| [`POST /closures`](/docs/developers/rest/closed-days#post-closures) | Close on a day |
| [`DELETE /closures/{id}`](/docs/developers/rest/closed-days#delete-closuresid) | Open again on a day |
| [`POST /back-in-a-moment`](/docs/developers/rest/closed-days#post-back-in-a-moment) | Say on the home page that you are back in a moment |

### [Productions](/docs/developers/rest/productions)

| Address | What it does |
| --- | --- |
| [`GET /productions`](/docs/developers/rest/productions#get-productions) | List productions |
| [`GET /productions/{id}`](/docs/developers/rest/productions#get-productionsid) | One production |
| [`POST /productions/{id}/approve`](/docs/developers/rest/productions#post-productionsidapprove) | Approve a production |
| [`POST /productions/{id}/send-back`](/docs/developers/rest/productions#post-productionsidsend-back) | Send a production back |

### [Reports and dashboards](/docs/developers/rest/reports-and-dashboards)

| Address | What it does |
| --- | --- |
| [`GET /reports`](/docs/developers/rest/reports-and-dashboards#get-reports) | Every report |
| [`GET /report`](/docs/developers/rest/reports-and-dashboards#get-report) | One report, over any days |
| [`GET /report-file`](/docs/developers/rest/reports-and-dashboards#get-report-file) | A report or a dashboard as a PDF or a CSV |
| [`GET /figures`](/docs/developers/rest/reports-and-dashboards#get-figures) | Every figure there is |
| [`GET /figure`](/docs/developers/rest/reports-and-dashboards#get-figure) | One figure, over any days |
| [`POST /reports/star`](/docs/developers/rest/reports-and-dashboards#post-reportsstar) | Star a report, or take its star off |
| [`GET /dashboards`](/docs/developers/rest/reports-and-dashboards#get-dashboards) | The dashboards |
| [`GET /dashboard`](/docs/developers/rest/reports-and-dashboards#get-dashboard) | One dashboard, with what each widget shows |
| [`GET /dashboard-widgets`](/docs/developers/rest/reports-and-dashboards#get-dashboard-widgets) | What a dashboard can hold |
| [`POST /dashboards`](/docs/developers/rest/reports-and-dashboards#post-dashboards) | Make a dashboard |
| [`PATCH /dashboards/{id}`](/docs/developers/rest/reports-and-dashboards#patch-dashboardsid) | Rename a dashboard, share it, or choose its days |
| [`POST /dashboards/{id}/arrange`](/docs/developers/rest/reports-and-dashboards#post-dashboardsidarrange) | Take one step in arranging a dashboard |
| [`POST /dashboards/first`](/docs/developers/rest/reports-and-dashboards#post-dashboardsfirst) | Choose the dashboard that opens first |
| [`DELETE /dashboards/{id}`](/docs/developers/rest/reports-and-dashboards#delete-dashboardsid) | Delete a dashboard |
| [`GET /goals`](/docs/developers/rest/reports-and-dashboards#get-goals) | The goals, and how each stands |
| [`POST /goals`](/docs/developers/rest/reports-and-dashboards#post-goals) | Set a goal |
| [`DELETE /goals/{id}`](/docs/developers/rest/reports-and-dashboards#delete-goalsid) | Take a goal away |

### [Alerts and scheduled reports](/docs/developers/rest/alerts-and-scheduled-reports)

| Address | What it does |
| --- | --- |
| [`GET /figure-alerts`](/docs/developers/rest/alerts-and-scheduled-reports#get-figure-alerts) | The alerts on figures |
| [`POST /figure-alerts`](/docs/developers/rest/alerts-and-scheduled-reports#post-figure-alerts) | Be told when a figure crosses a line |
| [`POST /figure-alerts/{id}/pause`](/docs/developers/rest/alerts-and-scheduled-reports#post-figure-alertsidpause) | Pause an alert |
| [`POST /figure-alerts/{id}/resume`](/docs/developers/rest/alerts-and-scheduled-reports#post-figure-alertsidresume) | Turn an alert on again |
| [`DELETE /figure-alerts/{id}`](/docs/developers/rest/alerts-and-scheduled-reports#delete-figure-alertsid) | Take an alert away |
| [`GET /report-sends`](/docs/developers/rest/alerts-and-scheduled-reports#get-report-sends) | The reports that are sent by themselves |
| [`POST /report-sends`](/docs/developers/rest/alerts-and-scheduled-reports#post-report-sends) | Send a report every day, week or month |
| [`POST /report-sends/{id}/send`](/docs/developers/rest/alerts-and-scheduled-reports#post-report-sendsidsend) | Send one now |
| [`POST /report-sends/{id}/pause`](/docs/developers/rest/alerts-and-scheduled-reports#post-report-sendsidpause) | Pause one |
| [`POST /report-sends/{id}/resume`](/docs/developers/rest/alerts-and-scheduled-reports#post-report-sendsidresume) | Turn one on again |
| [`DELETE /report-sends/{id}`](/docs/developers/rest/alerts-and-scheduled-reports#delete-report-sendsid) | Take one away |

### [Workflows](/docs/developers/rest/workflows)

| Address | What it does |
| --- | --- |
| [`GET /workflows`](/docs/developers/rest/workflows#get-workflows) | Every workflow |
| [`GET /workflows/{id}`](/docs/developers/rest/workflows#get-workflowsid) | One workflow, with its draft |
| [`POST /workflows`](/docs/developers/rest/workflows#post-workflows) | Make a workflow |
| [`PATCH /workflows/{id}`](/docs/developers/rest/workflows#patch-workflowsid) | Change a workflow’s draft, name or purpose |
| [`POST /workflows/{id}/publish`](/docs/developers/rest/workflows#post-workflowsidpublish) | Publish a draft and turn it on |
| [`POST /workflows/{id}/pause`](/docs/developers/rest/workflows#post-workflowsidpause) | Turn a workflow off |
| [`POST /workflows/{id}/resume`](/docs/developers/rest/workflows#post-workflowsidresume) | Turn a workflow on again |
| [`POST /workflows/{id}/archive`](/docs/developers/rest/workflows#post-workflowsidarchive) | Archive a workflow |
| [`POST /workflows/{id}/restore`](/docs/developers/rest/workflows#post-workflowsidrestore) | Bring an archived workflow back |
| [`DELETE /workflows/{id}`](/docs/developers/rest/workflows#delete-workflowsid) | Delete an archived workflow |
| [`GET /workflows/{id}/versions`](/docs/developers/rest/workflows#get-workflowsidversions) | What was published before |
| [`POST /workflows/{id}/take-version`](/docs/developers/rest/workflows#post-workflowsidtake-version) | Put an earlier version in place of the draft |
| [`POST /workflows/{id}/secret`](/docs/developers/rest/workflows#post-workflowsidsecret) | A new secret for the address another system posts to |
| [`POST /workflows/{id}/try`](/docs/developers/rest/workflows#post-workflowsidtry) | Try a draft |
| [`POST /workflows/{id}/start`](/docs/developers/rest/workflows#post-workflowsidstart) | Start a workflow by hand |
| [`GET /workflow-runs`](/docs/developers/rest/workflows#get-workflow-runs) | How runs went |
| [`GET /workflow-runs/{id}`](/docs/developers/rest/workflows#get-workflow-runsid) | One run, step by step |
| [`POST /workflow-runs/{id}/answer`](/docs/developers/rest/workflows#post-workflow-runsidanswer) | Answer what a workflow asks |
| [`POST /workflow-runs/{id}/stop`](/docs/developers/rest/workflows#post-workflow-runsidstop) | Stop a run |
| [`POST /workflow-runs/{id}/retry`](/docs/developers/rest/workflows#post-workflow-runsidretry) | Go on with a run that failed |
| [`POST /workflow-runs/{id}/settle`](/docs/developers/rest/workflows#post-workflow-runsidsettle) | Say whether a call that broke off got there |
| [`GET /workflow-parts`](/docs/developers/rest/workflows#get-workflow-parts) | What a workflow can be made of |
| [`GET /workflow-templates`](/docs/developers/rest/workflows#get-workflow-templates) | The ready-made workflows |

### [A whole case at once](/docs/developers/rest/a-whole-case-at-once)

| Address | What it does |
| --- | --- |
| [`POST /tag-reads`](/docs/developers/rest/a-whole-case-at-once#post-tag-reads) | Send every tag a reader saw |
| [`GET /tag-reads`](/docs/developers/rest/a-whole-case-at-once#get-tag-reads) | Lists waiting to be confirmed |
| [`GET /tag-reads/{id}`](/docs/developers/rest/a-whole-case-at-once#get-tag-readsid) | One list, as it stands now |
| [`POST /tag-reads/{id}/check-out`](/docs/developers/rest/a-whole-case-at-once#post-tag-readsidcheck-out) | Check out what is ready on a list |
| [`POST /tag-reads/{id}/check-in`](/docs/developers/rest/a-whole-case-at-once#post-tag-readsidcheck-in) | Check in what is back on a list |
| [`POST /tag-reads/{id}/record`](/docs/developers/rest/a-whole-case-at-once#post-tag-readsidrecord) | Record a list in its audit |

### [The staff and what was done](/docs/developers/rest/the-staff-and-what-was-done)

| Address | What it does |
| --- | --- |
| [`GET /activity`](/docs/developers/rest/the-staff-and-what-was-done#get-activity) | What was done, by whom and when |
| [`GET /staff`](/docs/developers/rest/the-staff-and-what-was-done#get-staff) | Who is on the staff |

### [Emails](/docs/developers/rest/emails)

| Address | What it does |
| --- | --- |
| [`GET /emails`](/docs/developers/rest/emails#get-emails) | The email log |
| [`POST /emails/{id}/send-again`](/docs/developers/rest/emails#post-emailsidsend-again) | Send an email again |
| [`POST /emails/{id}/stop`](/docs/developers/rest/emails#post-emailsidstop) | Stop an email that is waiting |
| [`GET /auto-emails`](/docs/developers/rest/emails#get-auto-emails) | The automatic emails |
| [`PATCH /auto-emails`](/docs/developers/rest/emails#patch-auto-emails) | Change an automatic email |

### [Time clock](/docs/developers/rest/time-clock)

| Address | What it does |
| --- | --- |
| [`GET /shifts`](/docs/developers/rest/time-clock#get-shifts) | Who worked when |
| [`POST /clock`](/docs/developers/rest/time-clock#post-clock) | Clock somebody in or out |
| [`POST /shifts/approve`](/docs/developers/rest/time-clock#post-shiftsapprove) | Approve hours |
| [`POST /shifts/reopen`](/docs/developers/rest/time-clock#post-shiftsreopen) | Open approved hours again |

### [The waitlist](/docs/developers/rest/the-waitlist)

| Address | What it does |
| --- | --- |
| [`GET /waitlist`](/docs/developers/rest/the-waitlist#get-waitlist) | Who waits for gear |
| [`POST /waitlist`](/docs/developers/rest/the-waitlist#post-waitlist) | Put somebody on the waitlist |
| [`POST /waitlist/{id}/book`](/docs/developers/rest/the-waitlist#post-waitlistidbook) | Book what somebody waits for |
| [`POST /waitlist/{id}/remove`](/docs/developers/rest/the-waitlist#post-waitlistidremove) | Take somebody off the waitlist |

### [Who may sign in to the portal](/docs/developers/rest/who-may-sign-in-to-the-portal)

| Address | What it does |
| --- | --- |
| [`GET /portal-access/{id}`](/docs/developers/rest/who-may-sign-in-to-the-portal#get-portal-accessid) | Whether a borrower may use the portal |
| [`POST /portal-access/{id}/invite`](/docs/developers/rest/who-may-sign-in-to-the-portal#post-portal-accessidinvite) | Invite a borrower to the portal |
| [`POST /portal-access/{id}/shut-out`](/docs/developers/rest/who-may-sign-in-to-the-portal#post-portal-accessidshut-out) | Shut a borrower out of the portal |
| [`POST /portal-access/{id}/let-in`](/docs/developers/rest/who-may-sign-in-to-the-portal#post-portal-accessidlet-in) | Let a borrower into the portal again |
| [`POST /portal-access/{id}/sign-out`](/docs/developers/rest/who-may-sign-in-to-the-portal#post-portal-accessidsign-out) | Sign a borrower out of the portal everywhere |

### [Asking for more time](/docs/developers/rest/asking-for-more-time)

| Address | What it does |
| --- | --- |
| [`GET /more-time`](/docs/developers/rest/asking-for-more-time#get-more-time) | Who asks for more time |
| [`POST /more-time/{id}/give`](/docs/developers/rest/asking-for-more-time#post-more-timeidgive) | Give somebody more time |
| [`POST /more-time/{id}/refuse`](/docs/developers/rest/asking-for-more-time#post-more-timeidrefuse) | Say no to more time |

### [Damage and repairs](/docs/developers/rest/damage-and-repairs)

| Address | What it does |
| --- | --- |
| [`GET /incidents`](/docs/developers/rest/damage-and-repairs#get-incidents) | List incidents |
| [`GET /incidents/{id}`](/docs/developers/rest/damage-and-repairs#get-incidentsid) | One incident |
| [`GET /repairs`](/docs/developers/rest/damage-and-repairs#get-repairs) | List repair tickets |
| [`GET /repairs/{id}`](/docs/developers/rest/damage-and-repairs#get-repairsid) | One repair ticket |
| [`GET /repairs/{id}/pdf`](/docs/developers/rest/damage-and-repairs#get-repairsidpdf) | A repair ticket on paper, to go with the gear |
| [`POST /incidents`](/docs/developers/rest/damage-and-repairs#post-incidents) | Report damage, a loss or a problem |
| [`POST /incidents/{id}/status`](/docs/developers/rest/damage-and-repairs#post-incidentsidstatus) | Change an incident’s status |
| [`POST /incidents/{id}/part`](/docs/developers/rest/damage-and-repairs#post-incidentsidpart) | Say which part is broken |
| [`POST /incidents/{id}/notes`](/docs/developers/rest/damage-and-repairs#post-incidentsidnotes) | Add a note to an incident |
| [`POST /incidents/{id}/assign`](/docs/developers/rest/damage-and-repairs#post-incidentsidassign) | Say who follows an incident up |
| [`POST /incidents/{id}/booking`](/docs/developers/rest/damage-and-repairs#post-incidentsidbooking) | Say which booking an incident happened on |
| [`DELETE /incidents/{id}`](/docs/developers/rest/damage-and-repairs#delete-incidentsid) | Delete an incident opened by mistake |
| [`POST /repairs/{id}/quote`](/docs/developers/rest/damage-and-repairs#post-repairsidquote) | Make a quote from a repair ticket |
| [`POST /repairs/{id}/order`](/docs/developers/rest/damage-and-repairs#post-repairsidorder) | Make a purchase order from a repair ticket |
| [`POST /incidents/{id}/repairs`](/docs/developers/rest/damage-and-repairs#post-incidentsidrepairs) | Open a repair ticket |
| [`PATCH /repairs/{id}`](/docs/developers/rest/damage-and-repairs#patch-repairsid) | Change a repair ticket |
| [`POST /repairs/{id}/status`](/docs/developers/rest/damage-and-repairs#post-repairsidstatus) | Move a repair ticket on |
| [`POST /repairs/{id}/charge`](/docs/developers/rest/damage-and-repairs#post-repairsidcharge) | Put a repair on the booking’s invoice |

### [What is owed for gear](/docs/developers/rest/what-is-owed-for-gear)

| Address | What it does |
| --- | --- |
| [`GET /owed`](/docs/developers/rest/what-is-owed-for-gear#get-owed) | What is owed for lost and damaged gear |
| [`POST /incidents/{id}/owed`](/docs/developers/rest/what-is-owed-for-gear#post-incidentsidowed) | Write down who pays for an incident |
| [`POST /owed/{id}/payments`](/docs/developers/rest/what-is-owed-for-gear#post-owedidpayments) | Record a payment for gear |
| [`POST /owed/{id}/settle`](/docs/developers/rest/what-is-owed-for-gear#post-owedidsettle) | Settle what is owed without a payment |
| [`POST /owed/{id}/give-back`](/docs/developers/rest/what-is-owed-for-gear#post-owedidgive-back) | Record money given back for gear |
| [`POST /owed/{id}/reopen`](/docs/developers/rest/what-is-owed-for-gear#post-owedidreopen) | Open again what was settled by mistake |

### [Gear somebody keeps](/docs/developers/rest/gear-somebody-keeps)

| Address | What it does |
| --- | --- |
| [`GET /long-loans`](/docs/developers/rest/gear-somebody-keeps#get-long-loans) | Loans with no end date, and long ones |
| [`POST /long-loans/{id}/seen`](/docs/developers/rest/gear-somebody-keeps#post-long-loansidseen) | Say the gear was seen |
| [`POST /long-loans/{id}/ask`](/docs/developers/rest/gear-somebody-keeps#post-long-loansidask) | Ask now whether they still have it |

### [Notes between shifts](/docs/developers/rest/notes-between-shifts)

| Address | What it does |
| --- | --- |
| [`GET /shift-notes`](/docs/developers/rest/notes-between-shifts#get-shift-notes) | The notes that are up now |
| [`POST /shift-notes`](/docs/developers/rest/notes-between-shifts#post-shift-notes) | Leave a note for the next person |
| [`POST /shift-notes/{id}/done`](/docs/developers/rest/notes-between-shifts#post-shift-notesiddone) | Tick a note done |
| [`POST /shift-notes/{id}/read`](/docs/developers/rest/notes-between-shifts#post-shift-notesidread) | Say you have read a note |

### [One message to many people](/docs/developers/rest/one-message-to-many-people)

| Address | What it does |
| --- | --- |
| [`GET /group-emails`](/docs/developers/rest/one-message-to-many-people#get-group-emails) | The last 50 messages to a group |
| [`POST /group-emails`](/docs/developers/rest/one-message-to-many-people#post-group-emails) | Write a message to a group |
| [`POST /group-emails/{id}/send`](/docs/developers/rest/one-message-to-many-people#post-group-emailsidsend) | Send a message to its group |
| [`POST /group-emails/{id}/stop`](/docs/developers/rest/one-message-to-many-people#post-group-emailsidstop) | Stop a message part of the way |

### [Keeping a copy](/docs/developers/rest/keeping-a-copy)

| Address | What it does |
| --- | --- |
| [`GET /deleted`](/docs/developers/rest/keeping-a-copy#get-deleted) | What was deleted |

### [Set-up](/docs/developers/rest/set-up)

| Address | What it does |
| --- | --- |
| [`GET /setup`](/docs/developers/rest/set-up#get-setup) | How the program is set up |
| [`GET /setup/questions`](/docs/developers/rest/set-up#get-setupquestions) | Questions about how the place works |
| [`POST /setup/suggestions`](/docs/developers/rest/set-up#post-setupsuggestions) | Suggest changes to the set-up |
| [`GET /setup/suggestions/{id}`](/docs/developers/rest/set-up#get-setupsuggestionsid) | What became of a suggestion |

[The shapes](/docs/developers/rest/shapes) have every field of what is sent and answered.
