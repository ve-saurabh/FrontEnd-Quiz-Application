/*
 * The question bank.
 *
 * id       unique number (saved scores refer to it, so never reuse one)
 * topic    "html" | "css" | "js"
 * question text; wrap code in `backticks`
 * code     optional snippet shown under the question
 * options  four answers; the app shuffles them on screen
 * answer   index of the correct option in the list below
 * why      one or two sentences shown after answering
 */
const QUESTIONS = [
  /* ---------- HTML ---------- */
  {
    id: 1, topic: "html",
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "HighText Machine Language", "HyperText and Links Markup Language", "Hyperlink Text Management Language"],
    answer: 0,
    why: "HyperText is text that links to other text, and markup is the tags that describe its structure."
  },
  {
    id: 2, topic: "html",
    question: "Which element is the highest-level heading?",
    options: ["`<h1>`", "`<heading>`", "`<h6>`", "`<head>`"],
    answer: 0,
    why: "Headings run from `<h1>`, the most important, down to `<h6>`. `<head>` holds page metadata, not a heading."
  },
  {
    id: 3, topic: "html",
    question: "How do you create a hyperlink?",
    options: ["`<a href=\"url\">Link</a>`", "`<link url=\"url\">`", "`<a>url</a>`", "`<href url=\"url\">Link</href>`"],
    answer: 0,
    why: "The `href` attribute gives the anchor its destination. Without it, `<a>` is not a working link."
  },
  {
    id: 4, topic: "html",
    question: "Which tag inserts an image?",
    options: ["`<image>`", "`<img>`", "`<pic>`", "`<src>`"],
    answer: 1,
    why: "`<img>` is a void element: it takes `src` and `alt` attributes and has no closing tag."
  },
  {
    id: 5, topic: "html",
    question: "What is the correct way to create a checkbox?",
    options: ["`<checkbox>`", "`<input type=\"checkbox\">`", "`<input type=\"check\">`", "`<box>`"],
    answer: 1,
    why: "Checkboxes are inputs. An unknown type such as `check` falls back to a plain text field."
  },
  {
    id: 6, topic: "html",
    question: "Which element creates an unordered list?",
    options: ["`<ul>`", "`<ol>`", "`<list>`", "`<unlist>`"],
    answer: 0,
    why: "`<ul>` is for lists where order doesn't matter. `<ol>` numbers its items."
  },
  {
    id: 7, topic: "html",
    question: "Which element inserts a line break?",
    options: ["`<br>`", "`<lb>`", "`<break>`", "`<hr>`"],
    answer: 0,
    why: "`<br>` breaks the line. `<hr>` marks a thematic break and draws a horizontal rule."
  },
  {
    id: 8, topic: "html",
    question: "What is the `<meta>` tag for?",
    options: ["Describing the page, such as its charset or description", "Adding styles to the page", "Grouping form controls", "Displaying images"],
    answer: 0,
    why: "`<meta>` lives in the `<head>` and gives browsers and search engines information about the document."
  },
  {
    id: 9, topic: "html",
    question: "How do you open a link in a new tab?",
    options: ["`<a href=\"url\" target=\"_blank\">`", "`<a href=\"url\" target=\"_self\">`", "`<a href=\"url\" new-tab>`", "`<a href=\"url\" rel=\"tab\">`"],
    answer: 0,
    why: "`_blank` opens a new browsing context. `_self` is the default and reuses the current tab."
  },
  {
    id: 10, topic: "html",
    question: "Which attribute defines inline styles?",
    options: ["`class`", "`style`", "`styles`", "`font`"],
    answer: 1,
    why: "The `style` attribute takes CSS declarations directly, as in `style=\"color: red\"`."
  },
  {
    id: 31, topic: "html",
    question: "What should `alt` contain on a purely decorative image?",
    options: ["An empty string: `alt=\"\"`", "The word \"decorative\"", "The image's file name", "Nothing: leave the attribute out"],
    answer: 0,
    why: "An empty `alt` tells screen readers to skip the image. If it's missing, some read out the file name instead."
  },
  {
    id: 32, topic: "html",
    question: "Which attribute connects a `<label>` to an input elsewhere on the page?",
    options: ["`for`", "`name`", "`id`", "`target`"],
    answer: 0,
    why: "The label's `for` must match the input's `id`. Clicking the label then focuses the input."
  },
  {
    id: 33, topic: "html",
    question: "Which element should wrap the main, unique content of a page?",
    options: ["`<main>`", "`<section>`", "`<body>`", "`<content>`"],
    answer: 0,
    why: "A page should have one visible `<main>`. Assistive technology lets people jump straight to it."
  },
  {
    id: 34, topic: "html",
    question: "What does `defer` do on an external script?",
    code: "<script src=\"app.js\" defer></script>",
    options: ["Runs it after the HTML has been parsed", "Runs it only when the user interacts", "Downloads it after the page has loaded", "Stops it from running twice"],
    answer: 0,
    why: "The file downloads in parallel, then runs once parsing is done. Deferred scripts also keep their order."
  },
  {
    id: 35, topic: "html",
    question: "What type does a `<button>` inside a form have if you don't set one?",
    options: ["`submit`", "`button`", "`reset`", "`click`"],
    answer: 0,
    why: "That's why a stray button can submit a form by surprise. Add `type=\"button\"` to prevent it."
  },
  {
    id: 36, topic: "html",
    question: "Which pair gives you a show/hide widget with no JavaScript?",
    options: ["`<details>` and `<summary>`", "`<dialog>` and `<button>`", "`<dl>` and `<dt>`", "`<fieldset>` and `<legend>`"],
    answer: 0,
    why: "`<summary>` is always visible, and clicking it toggles the rest of `<details>`."
  },
  {
    id: 37, topic: "html",
    question: "Which of these is a void element, with no closing tag?",
    options: ["`<input>`", "`<textarea>`", "`<script>`", "`<button>`"],
    answer: 0,
    why: "Void elements can't have content. The other three all need a closing tag, even when empty."
  },
  {
    id: 38, topic: "html",
    question: "What does `<!DOCTYPE html>` do?",
    options: ["Puts the browser in standards mode", "Imports the HTML5 library", "Sets the page's language", "Checks the page for errors"],
    answer: 0,
    why: "Without it, browsers use quirks mode, which imitates the layout bugs of 1990s browsers."
  },
  {
    id: 39, topic: "html",
    question: "Which attribute delays loading an image until it's near the viewport?",
    options: ["`loading=\"lazy\"`", "`defer`", "`async`", "`preload=\"none\"`"],
    answer: 0,
    why: "`loading=\"lazy\"` works on images and iframes. Avoid it on images visible as soon as the page opens."
  },
  {
    id: 40, topic: "html",
    question: "How do you add your own data to an element?",
    options: ["`data-user-id=\"42\"`", "`custom:user-id=\"42\"`", "`var-user-id=\"42\"`", "`meta-user-id=\"42\"`"],
    answer: 0,
    why: "Any attribute starting with `data-` is valid, and JavaScript reads this one as `element.dataset.userId`."
  },

  /* ---------- CSS ---------- */
  {
    id: 11, topic: "css",
    question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
    answer: 0,
    why: "The cascade is the set of rules that decides which style wins when several apply."
  },
  {
    id: 12, topic: "css",
    question: "Which rule uses correct CSS syntax?",
    options: ["`body { color: black; }`", "`{ body: color = black; }`", "`body: color = black;`", "`{ body; color: black; }`"],
    answer: 0,
    why: "A rule is a selector followed by declarations in braces, each written as `property: value;`."
  },
  {
    id: 13, topic: "css",
    question: "Which property changes the background color?",
    options: ["`color`", "`bgcolor`", "`background-color`", "`back-color`"],
    answer: 2,
    why: "`bgcolor` is an obsolete HTML attribute. In CSS, `color` sets the text color."
  },
  {
    id: 14, topic: "css",
    question: "How do you write a comment in a CSS file?",
    options: ["`/* comment */`", "`// comment`", "`<!-- comment -->`", "`# comment`"],
    answer: 0,
    why: "CSS only has block comments. The `//` style works in Sass, but not in plain CSS."
  },
  {
    id: 15, topic: "css",
    question: "Which property changes the text color?",
    options: ["`font-color`", "`text-color`", "`color`", "`foreground`"],
    answer: 2,
    why: "`color` sets the text color, and `currentColor` lets other properties reuse it."
  },
  {
    id: 16, topic: "css",
    question: "How do you select the element with the id `header`?",
    options: ["`#header`", "`.header`", "`header`", "`*header`"],
    answer: 0,
    why: "`#` selects by id and `.` by class. A bare `header` selects `<header>` elements."
  },
  {
    id: 17, topic: "css",
    question: "What is the default value of `position`?",
    options: ["`static`", "`relative`", "`absolute`", "`fixed`"],
    answer: 0,
    why: "Static elements follow normal flow and ignore `top`, `right`, `bottom` and `left`."
  },
  {
    id: 18, topic: "css",
    question: "Which property controls the space between lines of text?",
    options: ["`letter-spacing`", "`line-height`", "`text-spacing`", "`line-space`"],
    answer: 1,
    why: "A unitless value such as `line-height: 1.5` scales with each element's own font size."
  },
  {
    id: 19, topic: "css",
    question: "How do you make text bold?",
    options: ["`font-weight: bold;`", "`font-style: bold;`", "`text-bold: true;`", "`text-weight: bold;`"],
    answer: 0,
    why: "`font-weight` accepts keywords or numbers, and `bold` equals 700. `font-style` is for italics."
  },
  {
    id: 20, topic: "css",
    question: "Which property changes the typeface of an element?",
    options: ["`font-family`", "`font-style`", "`font-text`", "`text-family`"],
    answer: 0,
    why: "`font-family` takes a list, and the browser uses the first font that's available."
  },
  {
    id: 41, topic: "css",
    question: "How wide is this box on screen, border included?",
    code: ".box {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 20px;\n  border: 5px solid;\n}",
    options: ["200px", "240px", "250px", "225px"],
    answer: 0,
    why: "With `border-box`, width already includes padding and border. With the default `content-box` it would be 250px."
  },
  {
    id: 42, topic: "css",
    question: "Which selector has the highest specificity?",
    options: ["`#nav`", "`.nav .link.active`", "`nav ul li a`", "`a:hover`"],
    answer: 0,
    why: "One id outweighs any number of classes, and one class outweighs any number of element names."
  },
  {
    id: 43, topic: "css",
    question: "In a row flex container, which property aligns items vertically?",
    options: ["`align-items`", "`justify-content`", "`vertical-align`", "`text-align`"],
    answer: 0,
    why: "`justify-content` works along the main axis and `align-items` across it. In a row, across is vertical."
  },
  {
    id: 44, topic: "css",
    question: "What is `1rem` relative to?",
    options: ["The root element's font size", "The parent's font size", "The viewport width", "The element's own width"],
    answer: 0,
    why: "The r is for root. `em` is the unit that depends on the local font size."
  },
  {
    id: 45, topic: "css",
    question: "What does this declaration create?",
    code: "grid-template-columns: repeat(3, 1fr);",
    options: ["Three columns sharing the space equally", "Three rows of equal height", "One column repeated on three pages", "Three columns, each 1px wide"],
    answer: 0,
    why: "`fr` is a fraction of the free space, so three `1fr` tracks split it three ways."
  },
  {
    id: 46, topic: "css",
    question: "How do you read a custom property called `--brand`?",
    options: ["`color: var(--brand);`", "`color: --brand;`", "`color: $brand;`", "`color: get(--brand);`"],
    answer: 0,
    why: "`var()` also takes a fallback, as in `var(--brand, navy)`. `$brand` is Sass syntax."
  },
  {
    id: 47, topic: "css",
    question: "Which one hides an element but keeps its space in the layout?",
    options: ["`visibility: hidden`", "`display: none`", "`position: absolute`", "`content: none`"],
    answer: 0,
    why: "`display: none` removes the box entirely, so everything after it moves up."
  },
  {
    id: 48, topic: "css",
    question: "When do these styles apply?",
    code: "@media (min-width: 600px) { … }",
    options: ["When the viewport is 600px or wider", "When the viewport is narrower than 600px", "Only at exactly 600px", "When the screen is 600px tall"],
    answer: 0,
    why: "`min-width` sets a lower limit, which suits mobile-first CSS: start small, then add wider layouts."
  },
  {
    id: 49, topic: "css",
    question: "An `absolute` element is positioned relative to what?",
    options: ["Its nearest positioned ancestor", "Its parent, always", "The viewport, always", "Its previous sibling"],
    answer: 0,
    why: "That's why you often see `position: relative` on a parent. With no such ancestor, the page itself is used."
  },
  {
    id: 50, topic: "css",
    question: "Which pseudo-class styles focus mainly for keyboard users?",
    options: ["`:focus-visible`", "`:hover`", "`:active`", "`:target`"],
    answer: 0,
    why: "Browsers match `:focus-visible` when an indicator helps, such as while tabbing, but usually not on a button click."
  },

  /* ---------- JavaScript ---------- */
  {
    id: 21, topic: "js",
    question: "How do you load an external script?",
    options: ["`<script src=\"app.js\"></script>`", "`<script href=\"app.js\"></script>`", "`<script ref=\"app.js\"></script>`", "`<link src=\"app.js\">`"],
    answer: 0,
    why: "Scripts use `src`. Stylesheets use `href`, on a `<link>` element."
  },
  {
    id: 22, topic: "js",
    question: "How do you show \"Hello World\" in an alert box?",
    options: ["`alert(\"Hello World\");`", "`msg(\"Hello World\");`", "`alertBox(\"Hello World\");`", "`msgBox(\"Hello World\");`"],
    answer: 0,
    why: "`alert()` is a method of `window`, and it blocks the page until it's dismissed."
  },
  {
    id: 23, topic: "js",
    question: "Which line declares a function?",
    options: ["`function greet() {}`", "`def greet() {}`", "`function:greet() {}`", "`function = greet() {}`"],
    answer: 0,
    why: "Function declarations are hoisted, so you can call `greet()` above the line that defines it."
  },
  {
    id: 24, topic: "js",
    question: "How do you call a function named `greet`?",
    options: ["`greet();`", "`call function greet();`", "`call greet;`", "`greet;`"],
    answer: 0,
    why: "The parentheses run it. `greet` on its own only refers to the function."
  },
  {
    id: 25, topic: "js",
    question: "How do you write a single-line comment?",
    options: ["`// comment`", "`-- comment`", "`' comment`", "`# comment`"],
    answer: 0,
    why: "`//` comments out the rest of the line. For several lines, use `/* … */`."
  },
  {
    id: 26, topic: "js",
    question: "How do you round 7.25 to the nearest integer?",
    options: ["`Math.round(7.25)`", "`round(7.25)`", "`Math.ceil(7.25)`", "`Math.rnd(7.25)`"],
    answer: 0,
    why: "This gives 7. `Math.ceil` always rounds up, so it would give 8."
  },
  {
    id: 27, topic: "js",
    question: "Which line creates an array?",
    options: ["`const c = [\"red\", \"green\"];`", "`const c = \"red\", \"green\";`", "`const c = (1: \"red\", 2: \"green\");`", "`const c = {\"red\", \"green\"};`"],
    answer: 0,
    why: "Square brackets make an array literal. Curly braces make an object, which needs keys."
  },
  {
    id: 28, topic: "js",
    question: "How do you check whether `x` equals 5?",
    options: ["`if (x === 5)`", "`if x = 5`", "`if (x = 5)`", "`if (x != 5)`"],
    answer: 0,
    why: "`===` compares without converting types. A single `=` assigns 5 to `x`, so the condition is always true."
  },
  {
    id: 29, topic: "js",
    question: "How do you add an item to the end of an array?",
    options: ["`list.push(item)`", "`list.add(item)`", "`list.append(item)`", "`list.unshift(item)`"],
    answer: 0,
    why: "`push` adds to the end and returns the new length. `unshift` adds to the start."
  },
  {
    id: 30, topic: "js",
    question: "Which event fires when someone clicks an element?",
    options: ["`click`", "`change`", "`mouseclick`", "`mouseover`"],
    answer: 0,
    why: "Listen with `element.addEventListener(\"click\", handler)`. Buttons also fire it for Enter and Space."
  },
  {
    id: 51, topic: "js",
    question: "What does this log?",
    code: "console.log(typeof null);",
    options: ["`\"object\"`", "`\"null\"`", "`\"undefined\"`", "It throws an error"],
    answer: 0,
    why: "It's a bug from JavaScript's first version, kept because fixing it would break existing sites."
  },
  {
    id: 52, topic: "js",
    question: "What does this log?",
    code: "console.log(\"5\" + 2, \"5\" - 2);",
    options: ["`52 3`", "`7 3`", "`52 52`", "`7 NaN`"],
    answer: 0,
    why: "With a string, `+` joins text. `-` only works on numbers, so `\"5\"` is converted first."
  },
  {
    id: 53, topic: "js",
    question: "What happens when this runs?",
    code: "const user = { name: \"Ada\" };\nuser.name = \"Grace\";",
    options: ["The name changes to Grace", "It throws a TypeError", "Nothing: the change is ignored", "A second user is created"],
    answer: 0,
    why: "`const` stops you reassigning the variable. It doesn't freeze the object it points to."
  },
  {
    id: 54, topic: "js",
    question: "Which method returns a new array with every item transformed?",
    options: ["`map()`", "`forEach()`", "`filter()`", "`find()`"],
    answer: 0,
    why: "`map` collects what your callback returns. `forEach` ignores it and returns `undefined`."
  },
  {
    id: 55, topic: "js",
    question: "In what order do the letters appear?",
    code: "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nconsole.log(\"C\");",
    options: ["A, C, B", "A, B, C", "B, A, C", "C, A, B"],
    answer: 0,
    why: "Even with no delay, the timer's callback waits until the current code has finished."
  },
  {
    id: 56, topic: "js",
    question: "What does an `async` function always return?",
    options: ["A promise", "`undefined`", "A callback", "The value itself"],
    answer: 0,
    why: "Whatever you return is wrapped in a promise, so callers use `await` or `.then()`."
  },
  {
    id: 57, topic: "js",
    question: "What does this log?",
    code: "const count = 0;\nconsole.log(count ?? 10);",
    options: ["`0`", "`10`", "`null`", "`true`"],
    answer: 0,
    why: "`??` falls back only for `null` and `undefined`. `count || 10` would give 10, because 0 is falsy."
  },
  {
    id: 58, topic: "js",
    question: "Which call stops a form from reloading the page on submit?",
    options: ["`event.preventDefault()`", "`event.stopPropagation()`", "`event.cancel()`", "`form.stop()`"],
    answer: 0,
    why: "`preventDefault` cancels the browser's own action. `stopPropagation` only stops the event from bubbling."
  },
  {
    id: 59, topic: "js",
    question: "How do you save an object in `localStorage`?",
    options: ["Convert it with `JSON.stringify` first", "Pass the object straight to `setItem`", "Convert it with `JSON.parse` first", "Objects can't be saved in any form"],
    answer: 0,
    why: "Storage holds only strings. Passing an object directly saves the useless text `[object Object]`."
  },
  {
    id: 60, topic: "js",
    question: "What does this log?",
    code: "const a = [1, 2];\nconst b = [...a];\nb.push(3);\nconsole.log(a.length);",
    options: ["`2`", "`3`", "`1`", "`undefined`"],
    answer: 0,
    why: "The spread syntax copies the items into a new array, so changing `b` leaves `a` alone."
  }
];
