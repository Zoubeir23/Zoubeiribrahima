**From Zero to Hero**

> The web is made of two simple building blocks: structure (HTML) and styling (CSS). Master them, and you can build any interface.
> - Tim Berners-Lee (inspired)

**Patrice Neussi** (inspired by the style of the previous guides)
*Full-Stack Developer - University of Yaounde I*

---

## Table of contents

**Preface**
**1. Introduction to front-end web**
1.1 How a website works
1.2 The role of HTML and CSS
1.3 Development environment

**2. HTML basics**
2.1 Structure of an HTML document
2.2 Tags, attributes and elements
2.3 The essential tags (headings, paragraphs, links, images)
2.4 HTML comments

**3. Text formatting and lists**
3.1 Formatting tags (`strong`, `em`, `mark`, etc.)
3.2 Ordered and unordered lists
3.3 Definition lists

**4. Links and anchors**
4.1 Absolute and relative links
4.2 Opening a link in a new tab
4.3 Internal anchors

**5. Images and media**
5.1 The `<img>` tag
5.2 Image formats (JPEG, PNG, WebP, SVG)
5.3 Video and audio (`<video>`, `<audio>`)

**6. HTML tables**
6.1 Structure (`<table>`, `<tr>`, `<td>`, `<th>`)
6.2 Merging cells (`colspan`, `rowspan`)

**7. HTML forms**
7.1 The `<form>` tag and the GET/POST methods
7.2 Input fields (`<input>`, `<textarea>`, `<select>`)
7.3 Buttons, labels and specific fields (email, date, etc.)
7.4 HTML5 validation

**8. Introduction to CSS**
8.1 CSS syntax (selectors, properties, values)
8.2 Three ways to include CSS (external, internal, inline)
8.3 Cascade and specificity

**9. Advanced CSS selectors**
9.1 Simple selectors (class, ID, type)
9.2 Contextual selectors (descendant, child, adjacent)
9.3 Pseudo-classes (`:hover`, `:nth-child`, `:not`)
9.4 Pseudo-elements (`::before`, `::after`)

**10. Colors and units**
10.1 Color names, hexadecimal, RGB, HSL
10.2 Absolute units (px, pt) and relative units (em, rem, %, vw, vh)

**11. The box model**
11.1 Content, padding, border, margin
11.2 Computing the real width
11.3 `box-sizing: border-box`

**12. Background and borders**
12.1 `background-color`, `background-image`
12.2 `border`, `border-radius`
12.3 Shadows (`box-shadow`, `text-shadow`)

**13. Positioning**
13.1 Normal flow (`static`)
13.2 `relative`, `absolute`, `fixed`, `sticky`
13.3 `z-index` (stacking)

**14. Flexbox: modern layout**
14.1 Principles: flex container and items
14.2 `flex-direction`, `justify-content`, `align-items`
14.3 `flex-wrap`, `flex-grow`, `order`
14.4 Concrete examples (navbar, card, centering)

**15. CSS Grid: the powerful grid**
15.1 Creating a grid (`display: grid`)
15.2 Defining columns and rows (`grid-template-columns`, `grid-template-rows`)
15.3 Placing items (`grid-column`, `grid-row`)
15.4 Gap, named areas (`grid-template-areas`)

**16. Responsive typography**
16.1 System fonts and web fonts (Google Fonts)
16.2 `@font-face`
16.3 Properties: `font-family`, `font-size`, `font-weight`, `line-height`

**17. Transitions and animations**
17.1 `transition` (gradual change)
17.2 `transform` (rotation, translation, scale)
17.3 Keyframes and `animation`

**18. Responsive design**
18.1 Viewport and the `<meta>` tag
18.2 Media queries (`@media`)
18.3 Approaches: mobile-first, common breakpoints
18.4 Responsive images (`srcset`, `picture`)

**19. Accessibility (a11y) and best practices**
19.1 ARIA attributes
19.2 Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
19.3 Contrast, keyboard navigation

**20. CSS preprocessors (introduction)**
20.1 SASS / SCSS: variables, nesting, mixins

**21. Tools and workflow**
21.1 DevTools (inspector)
21.2 W3C validation
21.3 File organization (BEM, OOCSS)

**22. Revision sheet**
22.1 Must-know HTML tags
22.2 Essential CSS properties
22.3 Frequent snippets

**23. Conclusion**
23.1 Recap
23.2 Projects to keep improving

---

## Preface

Welcome to **HTML & CSS - From Zero to Hero**.

This guide will teach you to create web pages from scratch, with no prior knowledge. You will master structure (HTML) and styling (CSS) to build modern, responsive and accessible sites.

Each chapter contains:
- clear explanations,
- code examples,
- practical exercises,
- pro tips.

> The most beautiful website in the world started with a simple `<html>` tag.

---

## 1. Introduction to front-end web

### 1.1 How a website works

- A browser sends a request to a server.
- The server sends back an **HTML** file (the structure).
- The browser reads the HTML, loads the **CSS** (styles) and **JavaScript** (interactions).
- It displays the page according to the CSS rules.

### 1.2 The role of HTML and CSS

- **HTML** (HyperText Markup Language): content and structure (headings, paragraphs, images...).
- **CSS** (Cascading Style Sheets): appearance (colors, sizes, layout).

### 1.3 Development environment

A simple text editor and a browser are enough.

**Recommendations:**
- Editor: VS Code, Sublime Text, or even Notepad++.
- Browser: Firefox (DevTools) or Chrome.
- The live-server extension (VS Code) to see changes live.

---

**Exercise 1**: Create a `my-site` folder, then an `index.html` file with the content `Hello world!` and open it in the browser.

---

## 2. HTML basics

### 2.1 Structure of an HTML document

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My first site</title>
</head>
<body>
    <h1>Welcome to my site</h1>
    <p>This is a paragraph.</p>
</body>
</html>
```

**Explanation:**
- `<!DOCTYPE html>`: declares the HTML5 version.
- `<html>`: root of the document.
- `<head>`: metadata (title, encoding, CSS...).
- `<body>`: visible content.

### 2.2 Tags, attributes and elements

An opening tag `<tag>` and a closing tag `</tag>` form an element.
Some are self-closing (`<img>`, `<br>`, `<input>`).

Attributes: `name="value"` (example: `<a href="https://example.com">`).

### 2.3 Essential tags

| Tag | Role |
|--------|------|
| `<h1>` to `<h6>` | Headings (h1 = most important) |
| `<p>` | Paragraph |
| `<a>` | Hyperlink |
| `<img>` | Image |
| `<br>` | Line break |
| `<hr>` | Horizontal line |

Example:

```html
<h2>About</h2>
<p>I am a web <strong>developer</strong>.</p>
<img src="photo.jpg" alt="My photo">
<a href="contact.html">Contact me</a>
```

### 2.4 HTML comments

```html
<!-- This is a comment, invisible on screen -->
```

---

**Exercise 2**: Create a page with a main heading, a subheading, a paragraph and an image of your choice.

---

## 3. Text formatting and lists

### 3.1 Formatting tags

- `<strong>`: important (bold, but also semantic)
- `<em>`: emphasis (italic)
- `<mark>`: highlighted
- `<small>`: secondary text
- `<del>`: strikethrough (deleted)
- `<ins>`: underlined (inserted)

### 3.2 Unordered (`<ul>`) and ordered (`<ol>`) lists

```html
<ul>
  <li>Apple</li>
  <li>Pear</li>
</ul>

<ol>
  <li>First</li>
  <li>Second</li>
</ol>
```

### 3.3 Definition lists

```html
<dl>
  <dt>HTML</dt>
  <dd>Structure language</dd>
  <dt>CSS</dt>
  <dd>Style language</dd>
</dl>
```

---

**Exercise 3**: Create a Recipe page with a list of ingredients (unordered) and the steps (ordered).

---

## 4. Links and anchors

### 4.1 Absolute and relative links

- Absolute: `https://example.com/page.html`
- Relative: `contact.html` (same folder), `images/photo.jpg` (subfolder), `../index.html` (parent folder)

### 4.2 Opening a link in a new tab

```html
<a href="https://google.com" target="_blank" rel="noopener">Google</a>
```

`rel="noopener"` improves security.

### 4.3 Internal anchors

```html
<h2 id="section1">Section 1</h2>
<a href="#section1">Go to section 1</a>
```

---

**Exercise 4**: Create a navigation menu (Home, Services, Contact) with links pointing to sections of the same page.

---

## 5. Images and media

### 5.1 The `<img>` tag

```html
<img src="photo.jpg" alt="Description" width="300" height="200">
```

`alt`: alternative text (required for accessibility).

### 5.2 Image formats

- JPEG: photos (with compression)
- PNG: transparency
- WebP: modern, lightweight
- SVG: vector (logos, icons)

### 5.3 Video and audio

```html
<video controls width="400">
  <source src="video.mp4" type="video/mp4">
  Your browser does not support video.
</video>

<audio controls>
  <source src="sound.mp3" type="audio/mpeg">
</audio>
```

---

**Exercise 5**: Add a gallery of 3 images to your page.

---

## 6. HTML tables

### 6.1 Structure

```html
<table border="1">
  <thead>
    <tr><th>Name</th><th>Age</th></tr>
  </thead>
  <tbody>
    <tr><td>Alice</td><td>30</td></tr>
    <tr><td>Bob</td><td>25</td></tr>
  </tbody>
</table>
```

### 6.2 Merging cells

```html
<tr>
  <td colspan="2">Cell across two columns</td>
</tr>
<tr>
  <td rowspan="2">Cell across two rows</td>
</tr>
```

---

**Exercise 6**: Create a table representing a timetable (rows = hours, columns = days).

---

## 7. HTML forms

### 7.1 The `<form>` tag

```html
<form action="/process" method="post">
  <!-- fields -->
</form>
```

- `method="get"`: the data appears in the URL (search).
- `method="post"`: to send sensitive or large data.

### 7.2 Input fields

```html
<input type="text" name="name" placeholder="Your name">
<input type="email" name="email" required>
<textarea name="message" rows="5" cols="30"></textarea>
<select name="country">
  <option value="fr">France</option>
  <option value="cm">Cameroon</option>
</select>
```

### 7.3 Buttons

```html
<button type="submit">Send</button>
<button type="reset">Clear</button>
```

### 7.4 HTML5 validation

Use `required`, `type="email"`, `type="number"`, `pattern`.

---

**Exercise 7**: Create a sign-up form (name, email, password, date of birth, a checkbox "I accept the terms").

---

## 8. Introduction to CSS

### 8.1 CSS syntax

```css
selector {
  property: value;
}
```

Example:

```css
p {
  color: blue;
  font-size: 16px;
}
```

### 8.2 Three ways to include CSS

1. **External** (recommended): `<link rel="stylesheet" href="style.css">`
2. **Internal**: `<style>` in the `<head>`
3. **Inline**: `<p style="color:red;">` (to avoid)

### 8.3 Cascade and specificity

- The more specific a rule is, the higher its priority.
- Order: `inline style` > `#id` > `.class` > `tag` > default rules.
- The `!important` keyword forces priority (to be used sparingly).

---

**Exercise 8**: Create a `style.css` file and link it to your HTML. Change the color of all headings to green.

---

## 9. Advanced CSS selectors

### 9.1 Simple selectors

```css
h1 { }
.my-class { }
#my-id { }
```

### 9.2 Contextual selectors

```css
div p { }
div > p { }
h1 + p { }
h1 ~ p { }
```

### 9.3 Pseudo-classes

```css
a:hover { color: red; }
li:nth-child(2) { }
input:focus { background: yellow; }
:not(p) { }
```

### 9.4 Pseudo-elements

```css
p::first-letter { font-size: 200%; }
p::before { content: "★ "; }
p::after { content: " ✓"; }
```

---

**Exercise 9**: Make every even row of a table have a light gray background (use `:nth-child(even)`).

---

## 10. Colors and units

### 10.1 Colors

- Names: `red`, `blue`, `lightgray`
- Hexadecimal: `#FF0000` (red)
- RGB: `rgb(255,0,0)`
- HSL: `hsl(0, 100%, 50%)`
- With transparency: `rgba(255,0,0,0.5)`, `hsla(...)`

### 10.2 Units

- **Absolute**: `px` (pixels), `pt` (points)
- **Relative**: `em`, `rem`, `%`, `vw`, `vh`

**Best practices**: use `rem` for font sizes, `%` or `vw` for responsive widths.

---

## 11. The box model

### 11.1 Components

Every HTML element is a rectangular box: content, padding, border, margin.

Properties: `width`, `height`, `padding`, `border`, `margin`.

### 11.2 Computing the real width

By default, the real width = `width` + paddings + horizontal borders.

### 11.3 `box-sizing: border-box`

```css
* {
  box-sizing: border-box;
}
```

Then `width` includes the padding and the border.

---

**Exercise 10**: Create two boxes side by side with different margins, borders and paddings. Test `box-sizing`.

---

## 12. Background and borders

### 12.1 Background

```css
div {
  background-color: #f0f0f0;
  background-image: url('pattern.png');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
```

### 12.2 Borders

```css
div {
  border: 2px solid black;
  border-radius: 10px;
  border-top: none;
}
```

### 12.3 Shadows

```css
box-shadow: 5px 5px 10px rgba(0,0,0,0.3);
text-shadow: 1px 1px 1px gray;
```

---

**Exercise 11**: Design a card with a background image, a rounded border and a shadow.

---

## 13. Positioning

### 13.1 Normal flow (`static`)

Elements are displayed one after the other.

### 13.2 `relative`, `absolute`, `fixed`, `sticky`

```css
.relative {
  position: relative;
  top: 10px;
}
.absolute {
  position: absolute;
  top: 0;
  left: 0;
}
.fixed {
  position: fixed;
  bottom: 20px;
  right: 20px;
}
.sticky {
  position: sticky;
  top: 0;
}
```

### 13.3 `z-index`

Controls the stacking order (higher = on top).

---

**Exercise 12**: Create a `fixed` banner at the top of the page and a Back to top button at the bottom right.

---

## 14. Flexbox

### 14.1 Principles

Flexbox distributes space inside a container and aligns its children.

```css
.container {
  display: flex;
}
```

### 14.2 Axes and alignments

- `flex-direction`: `row` or `column`
- `justify-content`: horizontal alignment
- `align-items`: vertical alignment

### 14.3 Behavior of items

- `flex-wrap`: `wrap`
- `flex-grow`
- `order`

### 14.4 Examples

```css
.parent {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
```

```css
.nav {
  display: flex;
  gap: 20px;
  list-style: none;
}
```

---

**Exercise 13**: Build a navigation bar with the logo on the left, links in the center and a sign-in icon on the right.

---

## 15. CSS Grid

### 15.1 Creating a grid

```css
.grid {
  display: grid;
  grid-template-columns: 200px 1fr 2fr;
  gap: 20px;
}
```

### 15.2 Defining columns and rows

- `fr`
- `repeat(3, 1fr)`
- `minmax(100px, auto)`

### 15.3 Placing items

```css
.item {
  grid-column: 1 / 3;
  grid-row: span 2;
}
```

### 15.4 Named areas

```css
.grid {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}
.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
```

---

**Exercise 14**: Create a magazine layout with a header, a side menu, a main area and a footer.

---

## 16. Responsive typography

### 16.1 System fonts

```css
body {
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
}
```

### 16.2 Google Fonts

```html
<link href="https://fonts.googleapis.com/css2?family=Open+Sans&display=swap" rel="stylesheet">
```

```css
body {
  font-family: 'Open Sans', sans-serif;
}
```

### 16.3 `@font-face`

```css
@font-face {
  font-family: 'MyFont';
  src: url('myFont.woff2') format('woff2');
}
```

### 16.4 Essential properties

- `font-size`
- `font-weight`
- `line-height`
- `text-align`

---

**Exercise 15**: Choose two Google Fonts (one for headings, one for body text) and apply them.

---

## 17. Transitions and animations

### 17.1 Transition

```css
.button {
  background: blue;
  transition: background 0.3s ease, transform 0.2s;
}
.button:hover {
  background: red;
  transform: scale(1.05);
}
```

### 17.2 Transforms

- `rotate(10deg)`
- `translate(20px, 10px)`
- `scale(1.2)`

### 17.3 Animations (keyframes)

```css
@keyframes blink {
  0% { opacity: 1; }
  50% { opacity: 0; }
  100% { opacity: 1; }
}
.alert {
  animation: blink 1s infinite;
}
```

---

**Exercise 16**: Make a button that changes color and grows on hover with a smooth transition.

---

## 18. Responsive design

### 18.1 Viewport

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

### 18.2 Media queries

```css
.container { grid-template-columns: 1fr; }

@media (min-width: 768px) {
  .container { grid-template-columns: 1fr 1fr; }
}

@media (min-width: 1024px) {
  .container { grid-template-columns: 1fr 1fr 1fr; }
}
```

### 18.3 Responsive images

```html
<img srcset="small.jpg 400w, large.jpg 800w"
     sizes="(max-width: 600px) 400px, 800px"
     src="large.jpg" alt="...">
```

The `<picture>` tag changes the image according to size or format.

---

**Exercise 17**: Make your page responsive: the navigation becomes a column on mobile, and the number of columns changes with the width.

---

## 19. Accessibility and best practices

### 19.1 HTML semantics

Use the appropriate tags:

- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- `<button>` rather than a clickable `<div>`.

### 19.2 ARIA attributes

```html
<button aria-label="Close">X</button>
<nav role="navigation">...</nav>
```

### 19.3 Contrast and keyboard navigation

- Check the contrast.
- Test navigation with the `Tab` key.

---

**Exercise 18**: Add `aria` attributes to a form and test keyboard navigation.

---

## 20. CSS preprocessors (introduction)

### 20.1 SASS / SCSS

```scss
$primary-color: #3498db;

nav {
  ul {
    margin: 0;
    li {
      display: inline-block;
    }
  }
}

@mixin border-radius($radius) {
  -webkit-border-radius: $radius;
  border-radius: $radius;
}
```

SCSS has to be compiled into CSS.

---

## 21. Tools and workflow

### 21.1 DevTools

- Inspect an element.
- Edit CSS live.
- Simulate mobile devices.

### 21.2 W3C validation

- [validator.w3.org](https://validator.w3.org) for HTML.
- [jigsaw.w3.org/css-validator](https://jigsaw.w3.org/css-validator) for CSS.

### 21.3 File organization

```text
my-project/
  index.html
  css/
    style.css
    reset.css
  images/
  js/
```

**BEM methodology**: `.card__title--large`.

---

## 22. Revision sheet

### 22.1 Must-know HTML tags

| Tag | Use |
|--------|-------|
| `<html>` | root |
| `<head>` | metadata |
| `<body>` | content |
| `<h1>` to `<h6>` | headings |
| `<p>` | paragraph |
| `<a>` | link |
| `<img>` | image |
| `<ul>`, `<ol>`, `<li>` | lists |
| `<table>` | table |
| `<form>` | form |
| `<div>` | generic container |
| `<span>` | inline container |

### 22.2 Essential CSS properties

| Property | Role |
|-----------|------|
| `color` | text color |
| `background` | background |
| `margin`, `padding` | spacing |
| `border` | border |
| `display` | block / inline / flex / grid |
| `position` | type of positioning |
| `width`, `height` | dimensions |
| `font-size` | font size |
| `text-align` | alignment |
| `flex` | flexible layout |
| `grid` | grid |

### 22.3 Frequent snippets

**Simple CSS reset:**

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
```

**Centering a div:**

```css
.center {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
```

**Responsive navbar (mobile-first):**

```css
.nav-links {
  display: none;
}
@media (min-width: 768px) {
  .nav-links {
    display: flex;
    gap: 20px;
  }
}
```

---

## 23. Conclusion

### 23.1 Recap

You have learned:

- The HTML structure and its semantic tags.
- Forms, tables, images and media.
- The basics of CSS: selectors, box, colors, units.
- Modern layout with **Flexbox** and **Grid**.
- Animations, transitions and responsive design.
- Accessibility and best practices.

### 23.2 Projects to keep improving

- **Online resume**: a simple page with a photo, skills, experience.
- **Restaurant page**: menu, gallery, booking form.
- **Clone of a home page**.
- **Personal portfolio**: responsive, scroll animations.

> It is not the size of the code that counts, but the beauty of the interface you create.

---

**Guide by Patrice Neussi (inspired by the Django guide style)**
*PROPENTATECH - 2025*
Email: propentatech@gmail.com
Web: www.propentatech.com
