# Service Booking Web App (JS DOM)

A laundry service booking page built with HTML, CSS and JavaScript (DOM manipulation).

## Files
- `index.html` - page structure
- `style.css` - styling
- `script.js` - add/skip items, cart, total and booking
- `drycleaning.jpg`, `ironing.jpg`, `wash.jpg` - service images

## Features
- Navbar with logo, links, username and a red Logout button
- Left section: "Added Items" list (shows "No Items Added" at first), Total Amount (starts at 0) and a "Book Now" form
- Right section: "Browse Our Services" showing one service at a time with image, name and price
- **Skip Item** shows the next service, **Add Item** adds it to the list and updates the total
- The Book now button shows an error if the cart is empty or the form is incomplete, and a confirmation when the booking is done
