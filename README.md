# React Blog UI (Responsive)

A responsive blog application built with **React** and **Vite** that renders blog data dynamically using **`.map()`** and reusable React components. The project includes category-based navigation, individual blog detail pages, and a layout that adapts across desktop, tablet, and mobile screens.

## Features

* Responsive UI for desktop, tablet, and mobile
* Dynamic blog rendering using `.map()`
* Reusable React components
* Category-based filtering
* Individual blog detail pages using React Router
* Clean card-based layout
* Google Fonts (Open Sans)

## Tech Stack

* React
* Vite
* JavaScript (ES6+)
* HTML5
* CSS3

## Libraries Used

* React Router DOM

## Folder Structure

```text
src/
├── assets/          # Blog images
├── components/      # Reusable UI components
│   ├── BlogCard.jsx
│   ├── Navbar.jsx
│   ├── TopBar.jsx
│   ├── Footer.jsx
│   └── Template.jsx
├── data/
│   └── blogsData.js
├── pages/
│   ├── Home.jsx
│   ├── FullStack.jsx
│   ├── DataScience.jsx
│   ├── CyberSecurity.jsx
│   ├── AI.jsx
│   ├── BlogDetails.jsx
│   └── Error.jsx
├── App.jsx
├── main.jsx
└── App.css
```

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/react-blog-ui.git
cd react-blog-ui
npm install
```

## Run the Project

Start the development server:

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
```

## Deployment

The project can be deployed using **Netlify**.

## Author

**Rovena Madharasi**

