# JavaScript Project Library

Every JavaScript project I build while learning, kept in one repository instead
of scattered across dozens of them. Each project is a self-contained folder with
its own `index.html`, `style.css`, `script.js` and `README.md`. The root
`index.html` is the index page that links to all of them.

## Structure

```
.
├── Section-02/
│   ├── 01-personal-profile-generator/
│   └── 02-grade-calculator/
│   ├── index.html
│   ├── README.md
│   ├── script.js
│   ├── style.css
│   └── variable.css
├── s02-02-grade-calculator/
├── s03-01-personal-profile-generator/
├── rw-01-personal-bookmark-manager/
├── pf-01-personal-knowledge-vault/
├── index.html      ← this index page
├── style.css
└── README.md
```

### Folder naming

```
Section-<section number>/<number>-<slug of the title>
```

For example, the first project in Section 02 lives at:

```
Section-02/01-personal-profile-generator/
```

The page generates that path from the data, so the folder must match. Group ids:

| id    | Group                             |
| ----- | --------------------------------- |
| `s02` | Fundamentals                      |
| `s03` | Functions, objects and arrays     |
| `s07` | DOM, events and state             |
| `s09` | Data structures and modern syntax |
| `s10` | Functions in depth                |
| `s11` | Working with arrays               |
| `s12` | Numbers, dates and timers         |
| `s13` | Advanced DOM                      |
| `s14` | Object-oriented JavaScript        |
| `s15` | Maps, geolocation and persistence |
| `s16` | Asynchronous JavaScript           |
| `s17` | Modules and tooling               |
| `s18` | MVC and data-driven apps          |
| `rw`  | Real-world applications           |
| `pf`  | Portfolio track                   |

The number is the project's position in its group, starting at `01`.

## Marking a project as built

Open `index.html`, find the project in the `GROUPS` array, and flip `built`:

```js
{ t:"Grade Calculator", d:1, s:"Totals, average and multi-branch grading.", built:true },
```

That single change makes the card clickable, links it to its folder, updates the
group's `x / y built` line, the four hero stats and the progress bar in the
header.

## Adding a project

Push a new object onto the right `items` array:

```js
{ t:"Markdown Note Editor", d:3, s:"Live preview and local persistence.", built:false },
```

Add it at the end of a group so existing folder numbers don't shift. To start a
whole new group, add another object to `GROUPS`:

```js
{ id:"lab", name:"Experiments", items:[ /* ... */ ] },
```

Nothing else in the file needs editing — the page, filters, counts and progress
bar all derive from this array.

### Difficulty

`d` runs 1–5 and renders as the small block meter on each card. Roughly:
1 fundamentals, 2 comfortable practice, 3 multi-concept, 4 architecture matters,
5 capstone.

## Filters

Search by title or summary, filter by built/planned, and filter by difficulty
band. All client-side — open `index.html` in a browser, no build step.
