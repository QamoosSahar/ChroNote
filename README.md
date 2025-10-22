# 🌟 LumiDiary

**ChroNote** is a multi-page digital diary web app designed for personal journaling, profile editing, and a polished user experience — complete with dark mode, search functionality, and responsive design.

---

## 📌 Features

- 📝 Add, edit, and delete diary entries
- 🔍 Search through your notes
- 🌙 Toggle between light and dark mode
- 👤 View and edit user profile
- 📅 Join date tracking
- 📂 LocalStorage-based data persistence
- 📱 Responsive design with Bootstrap

---

## 📁 Pages

| Page | Description |
|------|-------------|
| `index.html` | Login and registration |
| `dashboard.html` | View all diary entries |
| `diary.html` | Add new diary entries |
| `profile.html` | View and edit profile |
| `contact.html` | Contact us + logout |

---

## 🚀 How to Run the Project

1. **Download or clone the project**  
   You can download the ZIP file or use Git to clone the repository.

2. **Open the project folder**  
   Make sure all files (HTML, CSS, JS, and `diary.json`) are in the same folder structure.

3. **Run the project locally**  
   Open `index.html` in your browser to start the app.

   > ⚠️ **Important:**  
   > This project uses `fetch()` to load data from `diary.json`. Due to browser security restrictions (CORS), you **must run the project using a local server** (such as Live Server in VS Code) to avoid errors.  
   > ❌ Opening `index.html` directly by double-clicking may result in fetch errors.  
   > ✅ Recommended: Use [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) or run a local server with Python/Node.js.

4. **Register a new user**  
   Fill out the registration form to create a user profile.

5. **Explore the app**  
   - Add and view diary entries  
   - Search through your notes  
   - Edit your profile  
   - Use dark mode toggle  
   - Visit the Contact Us page  
   - Logout and login again

---

## 📌 Notes for Reviewers

- This project uses `localStorage` for data persistence — no backend required.
- All features are client-side and work offline after initial load.
- Tested on Chrome and Firefox.
- Designed with accessibility and responsiveness in mind.

---

## 🌐 Live Demo

You can view the live version here:  
👉 [https://yourusername.github.io/LumiDiary](https://yourusername.github.io/LumiDiary)

---

## 🎨 Technologies Used

- HTML5  
- CSS3 + Bootstrap  
- JavaScript (Vanilla)  
- LocalStorage API

---

## 📬 Contact

For questions or feedback, visit the [Contact Us](contact.html) page.

---

## 📄 License

This project is open-source and free to use.
