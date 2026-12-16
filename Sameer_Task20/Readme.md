# Laundry Services Web App (JS Project)

A laundry service web application where users can explore services, add them to the cart, book, and get an email confirmation (using EmailJS).

## Files
- `index.html` - page structure
- `style.css` - styling (responsive)
- `script.js` - cart, booking, EmailJS and newsletter
- `hero.jpg` - hero section image

## Sections
1. Navigation bar - logo, Home / Services / About Us / Contact Us links and the username
2. Hero section - heading, description and a "Book a service today!" button that scrolls to the booking section
3. Our Achievements - 15+ laundry services, 240+ happy customers, 2+ years of experience
4. Booking section
   - Left: list of services with **Add Item / Remove Item** buttons
   - Right: **Added Items** list with total amount (starts at 0) and the **Book Now** form (full name, email, phone)
5. Quality description - Premium Services, Quick Support, Hassle Free Delivery, Affordable Prices
6. Newsletter subscription - full name and email with a Subscribe button
7. Footer - logo, about us, important links, contact and social icons

## Email confirmation (EmailJS)
When the user clicks **Book now**, the order details are sent to the user's email using EmailJS and the message
"Thank you For Booking the Service We will get back to you soon!" is shown below the button.

To make it work, set these 3 values at the top of `script.js`:

```js
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
```

The EmailJS template uses these variables: `to_name`, `to_email`, `phone`, `order_details`, `total_amount`.
