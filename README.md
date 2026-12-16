# MJ-Fashion

MJ Fashion is a Django-based e-commerce website designed for showcasing and selling fashion and lifestyle products online.

## Features

- Home Page
- Product Search
- Shopping Cart
- Checkout Page
- Contact Form
- About Us Page
- Responsive Design
- Django Backend
- SQLite Database

## Technologies Used

- Python
- Django
- HTML5
- CSS3
- Bootstrap
- JavaScript
- SQLite

## Installation

### Clone Repository

```bash
git clone https://github.com/jenishmalaviya981/MJ-Fashion.git
cd MJ-Fashion
```

### Run Migrations

```bash
python manage.py migrate
```

### Start Development Server

```bash
python manage.py runserver
```

Open:

http://127.0.0.1:8000/

## Design

The UI was redesigned around one idea: everything is a hang tag. Products hang from a rail on the home page, each product card has an eyelet and a tear-off price stub, and the brand mark is a tag.

- Palette: indigo ink `#1B2540`, marigold `#F2A900`, chalk `#F4F5F2`
- Type: Bricolage Grotesque (headings), Figtree (body)
- All custom styles live in `static/css/mj.css`; shared cart and toast code lives in `static/js/mj.js`
- Product cards come from one partial, `template/_product_card.html`, used by both Home and Search
- Keyboard focus is visible, forms have labels, and animation respects `prefers-reduced-motion`

## Project Structure

```text
MJ-Fashion/
│
├── firstproject/
├── home/
├── static/
│   ├── css/mj.css
│   ├── js/mj.js
│   └── (product and banner images)
├── template/
│   ├── base.html            (header, footer, messages, toasts)
│   ├── auth_base.html       (login and register layout)
│   ├── _product_card.html   (shared product card)
│   └── (one template per page)
├── manage.py
├── db.sqlite3
└── README.md
```

## Screenshots

Add screenshots of your website here.

## Author

Jenish Malaviya

GitHub:
https://github.com/jenishmalaviya981

## License

This project is created for learning and educational purposes.