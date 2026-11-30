# CertTrack – Assignment 3

## About

CertTrack is my Assignment 3 for INFR3120 – Web and Script Programming at Ontario Tech University. It's an online directory for keeping track of certifications, such as AWS, WHMIS, First Aid/CPR and Smart Serve. All the data is stored in a MongoDB Atlas database, and the site supports full CRUD, so you can **add, view, edit and delete** certifications from the web pages.

- **Live site (Render):** https://certtracker-yeva.onrender.com
- **GitHub repo:** https://github.com/luckmax/CertTracker
- **Project plan:** [`CertTrack_Project_Plan.docx`](CertTrack_Project_Plan.docx) (my idea, goals, features, workflow diagram, data model and page designs)

## How to run it

1. Install the packages:

   ```bash
   npm install
   ```

2. Make a file called `.env` next to `package.json` and put your MongoDB Atlas link in it:

   ```
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/certtracker
   ```

3. Start it and go to http://localhost:3000:

   ```bash
   npm start
   ```

## How I made it

The project was created with Express Generator and set up the same way we did in the class lectures:

```bash
npm install -g express-generator
express --view=ejs .
npm install
npm install mongoose dotenv bootstrap @fortawesome/fontawesome-free
```

- Moved `app.js` into a `config` folder and added `../` to the paths for `views`, `public`, `routes` and `node_modules`.
- Moved `bin/www` into `server.js`, deleted the `bin` folder and changed the start script to `node server.js`.
- Changed `var` to `let`.
- Put my own files in `public/Content` (CSS) and `public/Script` (JavaScript), like in Assignment 2.
- Deleted the generator files I don't use (`routes/users.js`, `public/stylesheets` and so on).

## Folders and files

```
CertTracker/
├── server.js                    # starts the site
├── config/
│   ├── app.js                   # main setup: database connection, views, routes, error page
│   └── db.js                    # gets the database link from .env (it's not in app.js)
├── models/
│   └── certification.js         # what one certification looks like
├── routes/
│   ├── index.js                 # home page
│   └── certification.js         # add, view, edit and delete
├── views/
│   ├── partials/                # header, navbar and footer (used on every page)
│   ├── certifications/
│   │   ├── list.ejs             # all certifications
│   │   ├── add.ejs              # add form
│   │   └── edit.ejs             # edit form (already filled in)
│   ├── index.ejs                # home page
│   └── error.ejs                # error / 404 page
├── public/
│   ├── Content/app.css          # my CSS
│   └── Script/app.js            # the "are you sure?" delete pop-up
├── .gitignore                   # hides node_modules and .env from GitHub
└── CertTrack_Project_Plan.docx  # project plan
```

## Database

- I'm using MongoDB Atlas. The database is called `certtracker` and the collection is `certifications`.
- Mongoose connects in `config/app.js`. When it works, the terminal says "Connected to MongoDB Atlas".
- Each certification has: `name`, `provider`, `category`, `status`, `dateEarned`, `expiryDate`, `credentialId` and `description`. MongoDB adds the `_id` by itself.
- The field names in the model match the `name` in my forms exactly, and the collection name is all lowercase so it matches MongoDB.

## Pages and routes (CRUD)

| What | Route | What it does |
| ---- | ----- | ------------ |
| Home | `GET /` and `/home` | Home page, with how many certifications I have (`countDocuments()`) |
| **Read** | `GET /certifications` | Shows all certifications (`find()`) |
| **Create** | `GET /certifications/add` | Shows the empty form |
| | `POST /certifications/add` | Saves the new one (`create()`), then goes back to the list |
| **Update** | `GET /certifications/edit/:id` | Shows the form already filled in (`findById()`) |
| | `POST /certifications/edit/:id` | Saves the changes (`findByIdAndUpdate()`), then goes back to the list |
| **Delete** | `GET /certifications/delete/:id` | Deletes it (`deleteOne()`), then goes back to the list |

All the routes use `async`/`await` with `try`/`catch`, following the class code, and use `res.redirect('/certifications')` after saving, editing or deleting.

### Delete pop-up

Every Delete button has the class `btn-delete`. In `public/Script/app.js`, I find all of them with `querySelectorAll` and add a click listener that shows a `confirm()` pop-up asking "Are you sure?". If you press **Cancel**, `event.preventDefault()` stops it, so it only deletes when you press **OK**.

## Design

- **Home page:** explains what the site is for, shows how many certifications I have (total, earned and in progress), what you can do, and buttons to the list and the add form.
- **Header and footer:** the same navbar and footer are on every page, even the error page. The link for the page you're on is highlighted, and on a phone the menu turns into a button.
- **List page:** every certification is a card with its category, a coloured status (Earned, In Progress or Expired), the dates and the credential ID, plus Edit and Delete buttons.
- **Different from the class app:** cards instead of a plain table, rounded buttons, gradient banners, and my own colours.
- **Colours:** navy and blue from my Assignment 1 and 2 (`#0B1F33`, `#1F4E79`, `#4F81BD`, `#D9E6F2`, `#F7F9FC`), with **Ontario Tech's orange (`#E75D2A`)** as the accent, because I wanted my school's colours to be the inspiration.
- **Footer fix:** in the class demo the footer covered the last row. My footer isn't stuck to the bottom of the screen, so that can't happen, but it still stays at the bottom on short pages.
- All my styles are in `public/Content/app.css`, which loads after Bootstrap so it can change Bootstrap's styles.

## Keeping my password safe

- My database link (with my username and password) is only in the `.env` file.
- `config/db.js` reads it with dotenv, so the password is **not** in `app.js` or anywhere else in the code.
- `.gitignore` has `.env` and `node_modules`, so they never go on GitHub.
- On Render, I added `MONGO_URI` as an Environment Variable.

## Putting it online

It's on Render as a Web Service connected to this GitHub repo. Build command: `npm install`, start command: `npm start`, plus the `MONGO_URI` environment variable. `server.js` uses `process.env.PORT` so Render can pick the port. In Atlas, Network Access allows `0.0.0.0/0` so Render can connect.

## Testing

I tested every page on my laptop and on a phone-sized screen: the home page numbers, adding, the list, editing (the form fills in and the changes save), deleting (Cancel keeps it, OK deletes it), the 404 page, and checked that `.env` isn't on GitHub.

## Sources

### From class

- INFR3120 class lectures and lecture code: Node, Express, Express Generator, EJS, Bootstrap and Font Awesome, partials and the config folder, MongoDB and Mongoose, all four CRUD operations, the delete confirmation pop-up and the footer fix, plus the CRUD Part 1 code.
- JavaScript lectures and Connolly & Hoar Chapters 8 and 9 (`confirm()`, `addEventListener`, `querySelectorAll` and `preventDefault()`).
- Tutorial 2B MongoDB (`countDocuments()`), and the tutorial CSS files (flexbox).
- HTML forms lecture (`<select>` and `<option>`).
- "MongoDB Cloud Deployment" from class, for setting up Atlas.
- MongoDB and MEAN Stack slides.
- My Assignment 2 (folder setup, IIFE script and colours).

### Outside resources

- **Bootstrap 5:** https://getbootstrap.com/ – layout, navbar, forms, buttons, badges and alerts.
- **Font Awesome Free:** https://fontawesome.com/ – icons.
- **Ontario Tech brand colours:** https://brand.ontariotechu.ca/ – the orange accent colour.
- **Render docs:** https://render.com/docs/deploy-node-express-app – deployment settings (no code).

### Outside code (not from class)

These are the only bits of code that didn't come from class (about 10 lines total):

| Code | Where | Why | Source |
| ---- | ----- | --- | ------ |
| `require('dotenv').config()` and `process.env.MONGO_URI` | `config/db.js` | Reads my database link from `.env`, which the assignment asks for | https://www.npmjs.com/package/dotenv |
| `toLocaleDateString('en-CA', { … timeZone: 'UTC' })` | `views/certifications/list.ejs` | Shows dates like "Nov 24, 2026" instead of the long default date | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleDateString |
| `toISOString().substring(0, 10)` | `views/certifications/edit.ejs` | Date boxes need YYYY-MM-DD so the edit form can fill them in | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString |
| `min-height: 100vh` | `public/Content/app.css` | Keeps the footer at the bottom on short pages without covering anything | https://developer.mozilla.org/en-US/docs/Web/CSS/length#vh |

### AI use

I wrote the code for this project myself, using the class lectures and lecture code as my main reference. I used ChatGPT as a support tool in these ways:

Planning: I discussed my idea and the pages and routes I planned to build.

Debugging: when I got errors (for example, [a real error]), I asked what they meant and fixed my code myself.

Explaining: I asked it to explain concepts I didn't fully understand, like [a real concept].

Proofreading: I used it to check the wording of my README.