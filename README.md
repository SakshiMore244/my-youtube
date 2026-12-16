# 🎥 Namaste YouTube

A YouTube-inspired video streaming application built with **React**, **Redux Toolkit**, **Tailwind CSS**, and **React Router**.

This project focuses on recreating the YouTube experience while exploring real-world frontend concepts, API integration, state management, and performance optimization.

🔗 **Live Demo:** https://my-youtube-bgft.vercel.app/

## ✨ Features

- 🏠 **YouTube-inspired UI** – Responsive layout with Navbar, Sidebar, Homepage, and Watch Page.
- 🔍 **Dynamic Search Suggestions** – Get search suggestions using the YouTube API.
- ⚡ **Debouncing** – Reduces unnecessary API calls while typing.
- 🧠 **Search Caching** – Stores previous search suggestions using Redux.
- ♾️ **Infinite Scrolling** – Loads more videos using API pagination.
- 💬 **Nested Comments** – Supports comments and multiple levels of replies.
- 🔴 **Live Chat Simulation** – Simulates real-time chat updates using `setInterval`.
- 💫 **Shimmer UI** – Displays loading placeholders while videos are being fetched.
- 📱 **Responsive Design** – Adapts to different screen sizes.

## 🛠️ Tech Stack

- **Frontend:** React.js, JavaScript
- **State Management:** Redux Toolkit
- **Styling:** Tailwind CSS
- **Routing:** React Router
- **API:** YouTube Data API v3
- **Deployment:** Vercel
- **Version Control:** Git & GitHub

## 📚 Key Learnings

Building this project helped me gain hands-on experience with:

- API integration and efficient data fetching.
- Debouncing and caching techniques.
- Global state management using Redux Toolkit.
- Infinite scrolling with API pagination.
- Managing nested data structures.
- Creating reusable React components.
- Improving user experience with loading states.

## 🚀 Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/SakshiMore244/my-youtube.git
   ```

2. Navigate to the project folder:

   ```bash
   cd my-youtube
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory and add your YouTube API key:

   ```env
   REACT_APP_GOOGLE_API_KEY=your_api_key
   ```

5. Start the development server:

   ```bash
   npm start
   ```

## 🙌 Acknowledgement

Built as a hands-on learning project to strengthen my frontend development skills and explore real-world React concepts.

---

⭐ If you find this project interesting, feel free to explore the repository!