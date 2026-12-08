
# LRC Kitchen – Restaurant Website and Online Ordering Platform

## 1. Project Overview

LRC Kitchen is a responsive restaurant website designed to provide customers with an easy and convenient way to explore the restaurant, browse its menu, learn about its story, make reservation requests, and place online food orders.

The platform aims to improve the restaurant's online presence by providing an accessible and user-friendly digital experience.

## 2. Project Objectives

- Create a user-friendly and responsive restaurant website.
- Showcase restaurant information, food offerings, and promotional content.
- Provide an interactive online ordering experience.
- Allow customers to customize their orders and manage a shopping cart.
- Demonstrate a checkout and payment interface.
- Present restaurant information, contact details, and location.

## 3. Technologies Used

- **HTML5:** Website structure and content.
- **CSS3:** Styling, layout, and responsive design.
- **JavaScript:** Interactive features and functionality.
- **Google Maps:** Restaurant location and directions.
- **HTML iframe:** Embedded demonstration payment interface.

## 4. Website Pages

The website consists of six main pages:

| Page | Description |
|---|---|
| Home (`index.html`) | Restaurant introduction, featured dishes, and customer reviews. |
| Menu (`menu.html`) | Digital menu with food categories, descriptions, prices, and dietary information. |
| About Us (`about.html`) | Restaurant background, culinary philosophy, chef introduction, gallery, and promotional video. |
| Reservations (`reservations.html`) | Reservation request form for selecting dates, times, and party sizes. |
| Online Ordering (`order.html`) | Food selection, order type, interactive shopping cart, order summary, and payment demonstration. |
| Contact (`contact.html`) | Restaurant contact details, opening hours, address, and map. |

## 5. Key Features

- Responsive navigation across all website pages.
- Digital menu with food categories and dietary filters.
- Interactive shopping cart with quantity adjustments.
- Automatic subtotal, tax, and total calculations.
- Delivery, takeout, and dine-in order options.
- Checkout interface with an embedded payment demonstration.
- Restaurant story and promotional content.
- Reservation request form.
- Customer reviews and restaurant information.

## 6. Project Structure
[TO DO]
## 7. How to Run the Project

1. Download or clone the project repository.
2. Extract the project files if downloaded as a ZIP.
3. Open the project folder in Visual Studio Code.
4. Open `index.html` in a web browser.
5. Navigate through the website using the navigation menu.

Alternatively, use the Live Server extension in Visual Studio Code to run the website locally.
### Launch Project in Server

- Launch your local server like Wamp or Xamp, put your repository over there and then open your project on 
your server Localhost port
- If using python server:
    * Open your Repository in VS Code 
    * Go to the Terminal
    * Run `python -m http.server 8080`
    * Go to your browser and go to: ` http://localhost:8080/ `
    * Open your reposity from there

## 8. Limitations

This project is a frontend demonstration and does not include backend or server-side processing.

- Actual payment processing is not supported.
- The payment interface is for demonstration purposes only.
- Orders are not transmitted to the restaurant.
- Reservation submissions are not stored in a database.
- Shopping cart data does not persist after refreshing or closing the browser.
- No customer account or authentication system is implemented.

## 9. Future Improvements

Potential future enhancements include:

- Integrating a backend and database.
- Implementing secure payment processing.
- Adding customer accounts and order history.
- Connecting reservations to a restaurant booking system.
- Implementing order confirmation notifications.
- Improving accessibility and multilingual support.

## 10. Authors

Developed as part of COMP2680 course.

**Project:** LRC Kitchen – Restaurant Website and Online Ordering Platform

## Project Notes: 
- Main style css with all the variables are in styles.css
- Fontawesome icon was include if you want to use some icons, just link ``` <link rel="stylesheet" href="../css/fontawesome_ico/css/all.min.css">```
- Always make sure to include `style.css` in every page you create so that you can use the variables in your other css
- Adding Header and Footer:
    * To add header in your page: add at the top ``` <div data-include="header"></div> ```
    * To add footer, add: ``` <div data-include="footer"></div> ```
    **N.B:** You have to include `style.css`, `common.js (defer)`, `fontawesome_ico/css/all.min.css (for footer icons)`

- Launching project:
    * Go to your VS Code Terminal, run ` python -m http.server 5040 ` (make sure nothing else run on that port)
    * Open you web browser and so to [Project Link](http://localhost:5040/) 