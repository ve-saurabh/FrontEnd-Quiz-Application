# Frontend Quiz

A quiz on **HTML**, **CSS** and **JavaScript**, built with plain HTML, CSS and JavaScript. There is no framework, no build step and nothing to install.

![Home page with the live topic picker](images/home.png)

The home page has a small live example powered by the topics you choose. Switch off CSS and it loses its design; switch off JavaScript and its button stops working. Your results come back as a cake with one layer per topic, and a perfect score lights the candle.

## Features

- **60 questions**, 20 per topic, some with code to read. Questions and answers are shuffled every time.
- **Practice mode** shows the answer and an explanation after each question.
- **Timed mode** gives you 30 seconds per question on one shared clock. You can go back and change answers until you finish.
- **Results** show a score for each topic and a full review of your answers.
- **Missed questions** are remembered for each name, so you can practise just those.
- **Saved progress**: refresh or leave, then resume where you stopped.
- **Score history** on your device, with every past quiz open to review.
- **Light and dark themes**, layouts for phone and desktop, and full keyboard control.

### Keyboard

| Key | Action |
| --- | --- |
| `1` to `4` | Choose an answer |
| `←` `→` | Previous or next question |
| `Enter` | Press the focused button (Next, after answering in practice mode) |

## Run it

```bash
git clone https://github.com/ve-saurabh/FrontEnd-Quiz-Application.git
```

Then open `index.html` in a browser.

## Screenshots

### Quiz
![A CSS question answered correctly, with an explanation](images/quiz.png)

### Results
![Results page with a score for each topic](images/results.png)

## Project structure

```
index.html          All three views: home, quiz and results
css/style.css       Styles, with colors and themes as variables at the top
js/questions.js     The question bank
js/store.js         Reading and writing localStorage
js/app.js           Quiz rules, routing and rendering
```

To add a question, add an object to `js/questions.js`. The comment at the top of the file explains each field.

## Privacy

Names, scores and progress stay in your browser's `localStorage`. There is no account and no server. The page loads its fonts from Google Fonts and falls back to system fonts when offline.

## Ideas for later

- Store scores in a database so they follow you between devices
- Deploy the project online
- Add topics such as accessibility and TypeScript
