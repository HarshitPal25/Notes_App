# NoteNest

A minimal note-taking web app with login, signup, and password strength indication and validation run on <u><b>zxcvbn</b></u> alogorithm
 
 ***
  <b> This is the screen shot i take to show how password is checked during signup </b>
 
<img width="1600" height="900" alt="Screenshot 2026-02-22 at 11 02 39" src="https://github.com/user-attachments/assets/80f59f9d-4587-4da6-96d3-e1fbee26300b" />
<img width="1600" height="900" alt="Screenshot 2026-02-22 at 11 02 55" src="https://github.com/user-attachments/assets/7ac4b969-7c05-4570-88a3-b8f3d43a848c" />

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

- `src/pages/` – Login, Signup, Notes pages
- `src/context/` – Auth state (localStorage)
- `src/utils/` – Password strength helpers
