# Profile Card Assignment (React + JSX)

## Project Description

This project is a beginner React assignment focused on converting HTML to JSX and applying JSX syntax rules.

The app displays a simple User Profile Card using a reusable React functional component.

## Learning Goals

- Convert standard HTML markup into valid JSX.
- Use JSX rules correctly:
	- Use one parent element.
	- Use `className` instead of `class`.
	- Self-close void elements (for example, `img`).
- Replace static text with dynamic JSX expressions using props.
- Write and run tests for normal cases and edge cases.

## Features Implemented

- `UserProfile` functional component created in `src/UserProfile.jsx`.
- HTML snippet converted to valid JSX.
- Dynamic props used for:
	- user name
	- user email
- Basic edge handling added:
	- fallback name when empty
	- fallback email when missing
	- safe email link behavior for invalid email
- Simple styling added in `src/index.css`.

## Tech Stack

- React
- Vite
- Vitest
- React Testing Library

## Project Structure

- `src/App.jsx`: Main app component.
- `src/UserProfile.jsx`: Profile card component.
- `src/UserProfile.test.jsx`: Component tests.
- `src/setupTests.js`: Test environment setup.
- `src/index.css`: Basic styling.

## Installation

1. Open a terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

## Run the App

Start the development server:

```bash
npm run dev
```

Then open the local URL shown in the terminal (usually http://localhost:5173).

## Run Tests

Run all tests once:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Test Cases (Assignment Evidence)

The test file includes at least 3 normal cases and at least 3 edge cases.

Normal cases:

1. Renders name and email from props.
2. Creates a correct `mailto:` link for a valid email.
3. Renders the profile image with alt text and class.

Edge cases:

1. Empty name shows fallback: `Unknown User`.
2. Missing email shows fallback: `Not provided`.
3. Invalid email uses safe fallback link: `#`.

## Build for Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Video Demo Script


1. Introduce the project goal.
	- Explain that the assignment is about converting HTML to JSX and applying JSX rules.

2. Show the component source.
	- Open `src/UserProfile.jsx`.
	- Point out JSX differences:
	  - single parent element
	  - `className` instead of `class`
	  - self-closing `img` tag
	  - dynamic values from props (`name`, `email`)

3. Show where props are passed.
	- Open `src/App.jsx`.
	- Show `UserProfile` receiving `name` and `email` props.

4. Run and show the app.
	- Run:

```bash
npm run dev
```

	- Open the browser and show the rendered profile card.

5. Show test file and test case categories.
	- Open `src/UserProfile.test.jsx`.
	- Mention there are 6 tests total:
	  - 3 normal cases
	  - 3 edge cases

6. Run tests live and show passing output.
	- Run:

```bash
npm test
```

	- Confirm all 6 tests pass.

7. Close with summary.
	- State that JSX conversion is complete and all required normal/edge test cases are passing.
