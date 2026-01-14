# Frontend Mentor - Interactive rating component solution

This is a solution to the [Time tracking dashboard challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/time-tracking-dashboard-UIQ7167Jw). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size.
- See hover states for all interactive elements on the page.
- Select and submit a number rating.
- See the "Thank you" card state after submitting a rating.

### Screenshot

|        Desktop Version                |        Mobile Version               |          Thank You card                |
| :----------------------------:        | :---------------------------:       | :------------------------------:       |
| ![desktop](./screenshots/desktop.png) | ![mobile](./screenshots/mobile.png) | ![thanks](./screenshots/thank-you.png) |

### Links

- Solution URL: [https://github.com/BaskoroR725/11-time-tracking-js-fetch.git](https://github.com/BaskoroR725/11-time-tracking-js-fetch.git)
- Live Site URL: [https://baskoror725.github.io/11-time-tracking-js-fetch/](https://baskoror725.github.io/11-time-tracking-js-fetch/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- SASS/SCSS
- BEM (Block Element Modifier)
- Mobile-first workflow
- Vanilla JavaScript

### What I learned

During this project, I focused on making the rating selection accessible by using hidden radio inputs. This allows screen readers to understand the component as a set of options and enables full keyboard navigation.

```javascript
const formData = new FormData(ratingForm);
const rating = formData.get("rating");
```

```scss
.card {
  padding: clamp(1.5rem, 5vw, 2rem);
  margin-block-end: 2rem;
  background-color: var(--clr-black-blue);
}
```

## Author

- Baskoro Ramadhan
