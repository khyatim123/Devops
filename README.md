# Student Registration

Simple static student registration demo site.

Files
- index.html — main page
- script.js — client-side logic
- style.css — styles
- testcases.json — sample data

Run locally

Option 1: Open `index.html` directly in your browser.

Option 2: Serve with a simple HTTP server:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

Docker

Build the image:

```bash
docker build -t student-registration .
```

Run the container on port 8080:

```bash
docker run -d -p 8080:80 --name student-registration student-registration
# then open http://localhost:8080
```

Notes
- The site is static; the Docker image uses Nginx to serve files.
