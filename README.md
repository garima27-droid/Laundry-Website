# Laundry Booking Website

A responsive laundry booking website that allows users to select laundry services, add them to a cart, calculate the total price, and submit their booking details through email.

## Features

- Responsive Design: Works on desktop.
- Mobile Hamburger Menu: Navigation menu for smaller screens.
- Laundry Services: Users can browse available laundry services.
- Add/Remove Services: Add or remove services from the cart.
- Dynamic Cart: Displays selected services and their prices.
- Automatic Price Calculation: Calculates the total amount based on selected services.
- Booking Form: Collects customer name, email, and phone number.
- Email Integration: Sends booking details using EmailJS.
- Success/Error Messages: Displays booking status to the user.
- Cart Reset: Clears the cart and form after successful booking.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- EmailJS

## Email Integration

This project uses EmailJS to send booking details directly to the configured email address without requiring a backend server.

The booking email includes:
- Customer name
- Email address
- Phone number
- Selected services
- Total price

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in your browser.
4. Configure your own EmailJS Public Key, Service ID, and Template ID in `script.js` to enable email functionality.

## Project Structure

```text
Laundry-Booking-Website/
│
├── img/
│   └── (Website screenshots and images)
│
├── index.html
├──gridd.css
├── style.css
├── script.js
└── README.md
```

## Future Improvements

- Add booking history.
- Add backend integration.
- Store booking details in a database.
- Improve form validation.
