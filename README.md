# Random User Cards | [README_FA](README_FA.md)

A simple and responsive web application that fetches random user data from the [Random User API](https://randomuser.me/) and displays it in user cards.

Users can load new random profiles and filter the displayed users by gender.


**[View the Demo Website](https://amirpouyaapsa.github.io/Random-User-Card/)**

## Features

- Fetch 8 random users from the Random User API.
- Display user profile information, including:
  - Profile picture
  - Full name
  - Country
  - Age
  - Email address
- Filter users by:
  - All users
  - Female
  - Male
- Load a new set of random users.
- Display loading skeletons while fetching data.
- Handle API errors and empty results.
- Responsive layout for different screen sizes.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- Async/Await
- Random User API

## Project Structure

```text
Random-User-Card/
├── css/
│   ├── reset.css
│   └── style.css
├── font/
│   └── Vazirmatn[wght].woff2
├── js/
│   └── app.js
├── index.html
├── LICENSE
├── README_FA.md
└── README.md
```

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/amirpouyaapsa/Random-User-Card
   ```

2. Navigate to the project directory:

   ```bash
   cd Random-User-Card
   ```

3. Open `index.html` in your browser.

**Note:** An active internet connection is required to fetch user data from the API.

## API Reference

This project uses the [Random User API](https://randomuser.me/).

**API Endpoint:**

```text
https://randomuser.me/api/?results=8
```

## Learning Objectives

This project was built to practice and improve JavaScript skills, including:

- Working with arrays and objects.
- Using functions and parameters.
- Selecting and manipulating DOM elements.
- Creating HTML elements dynamically with `createElement()`.
- Handling user interactions with `addEventListener()`.
- Fetching data from an external API using `fetch()`.
- Working with Promises and `async/await`.
- Handling errors with `try/catch`.
- Using conditional statements and loops.
- Implementing filtering functionality.
- Managing loading, error, and empty states.

## License

This project is open-source and available under the [MIT License](LICENSE).