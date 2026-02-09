# JobFinder - Modern Job Board Platform

JobFinder is a premium, fully responsive Job Board Frontend application designed for tech and creative professionals. Built with a focus on clean UI/UX and high-performance vanilla JavaScript, this project demonstrates real-world functionality including dynamic listing rendering, multi-criteria filtering, and a robust application workflow.

## 🚀 Key Features

- **Dynamic Job Listings**: All listings are rendered dynamically from a data layer, allowing for easy updates and scalability.
- **Smart Filtering System**: Real-time search by job title or company, combined with location and job type filters.
- **Dynamic Job Profiles**: A single template (`job.html`) that handles infinite job listings using URL query parameters.
- **Robust Application Form**: A professional "Apply Now" workflow with instant client-side validation for emails, phone numbers, and required fields.
- **Premium UI/UX**:
  - Fully responsive design (Mobile, Tablet, Desktop).
  - Modern typography using *Plus Jakarta Sans*.
  - Smooth micro-animations and hover effects.
  - Glassmorphism navigation bar.
- **Zero Dependencies**: Built entirely with Vanilla HTML5, CSS3, and JavaScript ES6+.

## 🛠️ Tech Stack

- **HTML5**: Semantic structure for SEO and accessibility.
- **CSS3**: Custom properties (variables), Flexbox, and CSS Grid.
- **JavaScript (ES6+)**: Module-based architecture, DOM manipulation, and URL parsing logic.
- **Google Fonts**: Plus Jakarta Sans for a professional aesthetic.

## 📸 Screenshots

*(Add your screenshots here after hosting)*

## 📂 Project Structure

```text
job-board/
├── assets/
│   ├── css/
│   │   └── style.css      # Core design system & responsive styles
│   ├── js/
│   │   ├── data.js       # Centralized job data/mock database
│   │   ├── main.js       # Homepage rendering & filtering logic
│   │   ├── details.js    # Job details dynamic rendering
│   │   └── apply.js      # Form validation & submission logic
├── index.html            # Marketplace homepage
├── job.html              # Job details profile page
└── apply.html            # Job application form page
```

## ⚙️ Local Setup

To run this project locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/jobfinder-frontend.git
   ```

2. **Open the project:**
   Simply open `index.html` in your favorite browser. OR, for the best experience with JS Modules, use a local server like **Live Server** (VS Code extension).

## 🚢 Deployment (GitHub Pages)

To deploy this project to GitHub Pages:

1. Create a new repository on GitHub named `jobfinder-frontend`.
2. Initialize git in your local folder:
   ```bash
   git init
   git add .
   git commit -m "feat: initial release of jobfinder platform"
   git remote add origin https://github.com/your-username/jobfinder-frontend.git
   git push -u origin main
   ```
3. Go to **Settings > Pages** in your GitHub repository and select the `main` branch as your source.

---

Built with ❤️ by [Your Name]
