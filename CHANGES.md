# UI redesign: what changed

New files
- static/css/mj.css, static/js/mj.js
- template/auth_base.html, _product_card.html, _messages.html, _messages_inline.html

Rewritten templates (same URLs, same form field names, same cart logic in localStorage)
- base, index, search, cart, checkout, contact, about, services, login, register

Small backend edits in home/views.py
- Each product has a `rating`; the home page now loops over `products` instead of repeating the HTML six times
- `index` also passes `featured` (first three products) for the hero rail
- `register` now saves the email the form already collected

Behaviour changes worth knowing
- Login and register now show their error and success messages (before, they were sent by the view but never displayed)
- Nav shows Log in / Log out depending on the user, and highlights the current page
- Cart items remember their image; Remove and Clear cart offer Undo instead of a confirm() popup
- Checkout success stays inside the page (before, it replaced the whole page, including the navbar) and no longer claims an email was sent
- Removed controls that did nothing: social login buttons, "Forgot password", "Remember me", dead social links on Contact, placeholder footer links
- Replaced via.placeholder.com image fallbacks (that service is gone) with an on-page fallback
- About: removed the "5+ Years Experience" stat because it contradicted "Est. 2017"
