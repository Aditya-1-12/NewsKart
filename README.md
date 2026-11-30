
# 📰 NewsKart – Your Daily News Companion

NewsKart is a simple and responsive news website built with React. I created this project to make it easier to explore the latest news from different categories and stay updated on what's happening around the world.

Whether you're interested in technology, sports, business, entertainment, or general news, NewsKart brings everything together in one place.

## ✨ Features

- **Multiple News Categories:** Browse news from categories like General, Business, Entertainment, Health, Science, Sports, and Technology.
- **Indian News:** Explore news related to India.
- **International News:** Stay updated with news from around the world.
- **Infinite Scrolling:** More articles load automatically as you scroll down, so you don't have to click a Next button.
- **Featured News:** A carousel highlights selected news articles.
- **Responsive Design:** Works on desktops, tablets, and mobile devices.
- **News Details:** Each article includes a title, description, image, source, publishing date, and a link to read the full story.

## 🛠️ Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- NewsAPI
- Vite

## 🚀 Getting Started

Want to run NewsKart on your computer? Follow these steps.

### 1. Clone the repository

```bash
git clone https://github.com/Aditya-1-12/NewsKart.git
```

### 2. Open the project folder

```bash
cd NewsKart
```

### 3. Install dependencies

```bash
npm install
```

### 4. Add your NewsAPI key

Create a `.env` file in the root folder and add your API key:

```env
VITE_NEWS_API_KEY=your_api_key_here
```

You can get an API key from [NewsAPI](https://newsapi.org/).

### 5. Start the development server

```bash
npm run dev
```

Now open the local URL shown in your terminal (usually `http://localhost:5173`) to explore NewsKart.

## 📁 Project Structure

```text
NewsKart/
│
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── News.jsx
│   │   ├── NewsItem.jsx
│   │   └── FeaturedCarousel.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── ...
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

*Note: The folder structure above is an example. Adjust it if your actual project structure is different.*

## 🔑 Environment Variables

NewsKart uses a NewsAPI key to fetch news articles.

For security reasons, don't upload your `.env` file or expose your API key on GitHub.

Make sure `.env` is included in your `.gitignore` file.

## 💡 Why I Built This Project

I built NewsKart as a way to practise my React skills and work on something practical rather than just following basic tutorials.

While building it, I got hands-on experience with React components, state management, API integration, handling loading and error states, and implementing infinite scrolling.

There are still things I'd like to improve, but this project has been a great learning experience.

## 🔮 Future Improvements

- Add a search feature to find specific news articles.
- Add a dark mode.
- Improve article filtering and sorting.
- Add bookmarks so users can save articles for later.

## 👨‍💻 Author

**Aditya**

Built with ❤️ using React.
