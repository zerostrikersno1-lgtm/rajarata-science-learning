# Rajarata Science Learning Platform

A static, GitHub Pages-compatible educational website for exploring Biology, Botany and Zoology course areas associated with the Faculty of Applied Sciences, Rajarata University of Sri Lanka.

## Important academic scope note

This is a functional learning-platform foundation, not a claim that every official course outline or every lesson in the degree programme has been fully transcribed. The seven initial course outlines were transcribed from the screenshots supplied in the conversation. Additional course titles were included from the handbook course inventory discussed during the project; their detailed outlines, credit values, prerequisites, semester placements and current status must be checked against the complete official handbook and current university sources before being represented as verified requirements.

The handbook is a 2021/2022 historical reference. The website keeps the official-curriculum reference track distinct from supplementary learning. It does not infer that a Biology + Botany + Zoology combination is an approved specialised honours pathway.

## Features implemented

- Responsive dashboard and subject/course library
- Course and topic search
- Topic explorer with Beginner, Intermediate and Advanced study scaffolds
- MCQ practice with automatic answer feedback and explanations
- Flashcards with known/difficult tracking
- Enzyme temperature teaching model and membrane-transport explainer
- Descriptive statistics calculator (sample variance, sample SD and standard error)
- Study task planner
- LocalStorage progress persistence
- JSON progress export/import and reset confirmation
- Browser print-to-PDF support
- Academic source notes and curriculum verification warnings
- Static hosting; no backend, login or API key required

## Technology

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- JSON data files
- Browser LocalStorage

## Project structure

```text
rajarata-science-learning/
├── index.html
├── 404.html
├── README.md
├── assets/
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── storage.js
├── data/
│   ├── curriculum.json
│   ├── questions.json
│   └── flashcards.json
└── docs/
    └── CURRICULUM_STATUS.md
```

## Run locally

Because the application loads JSON files with `fetch`, serve it through a local HTTP server. Do not open `index.html` directly using a `file://` URL.

Python option:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Extract this ZIP file.
3. Upload the contents of the `rajarata-science-learning` folder to the repository root (so `index.html` is at the root).
4. Commit and push.
5. In GitHub, open **Settings → Pages**.
6. Under Build and deployment, choose **Deploy from a branch**.
7. Select `main` and `/ (root)`, then Save.
8. Wait for the Pages deployment and open the published URL.

The app uses relative paths and hash-based navigation, so it works from a repository subpath.

## Student progress and backups

Progress is stored in LocalStorage on the current browser/device. It does not synchronize between devices. Use **Download & backup → Export JSON backup** to save progress. Use Import backup to restore it. Reset clears local progress after confirmation.

## Updating curriculum content

Edit `data/curriculum.json`. Each course uses:

- `code`
- `title`
- `subject`
- `year`
- `status`
- `topics`

Keep official source-derived course information distinct from supplementary content. Add detailed lesson content only after checking the official course outline and reliable academic references.

## Known limitations / next content-development tasks

- Course inventory beyond the seven screenshot-derived outlines needs direct handbook verification.
- Credits, prerequisites, semesters, current course availability and honours selection rules are not fully encoded.
- Lesson pages currently provide structured learning scaffolds rather than complete textbook chapters.
- The question bank and flashcard set are starter sets, not a comprehensive examination bank.
- Virtual lab models are simplified teaching demonstrations, not experimental substitutes.
- Statistical calculator currently covers descriptive sample statistics only; inferential calculators and charts remain to be developed.
- Video links are not included until individually verified.
- No authentication, cloud sync, server database or student records system is provided.

## License

Educational starter project. Confirm licensing before adding third-party images, fonts, videos or textbook content.
