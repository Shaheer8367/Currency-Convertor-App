<img width="1362" height="636" alt="Capture" src="https://github.com/user-attachments/assets/6db03da3-d795-4446-a04b-9905f1ac8f1a" />


💱 Currency Converter App

A simple Currency Converter built with React + Vite, styled using TailwindCSS, and powered by a custom currency conversion API hook.
It allows you to convert amounts between different currencies with a nice UI and background image.

🚀 Features

🌍 Convert between multiple currencies.

🔄 Swap button to switch "From" and "To" currencies.

📱 Responsive design using TailwindCSS.

🎨 Background image with blurred glass-effect card.

⚡ Built with Vite for fast development.

🛠️ Tech Stack

React (UI Library)

Vite (Build Tool)

TailwindCSS (Styling)

Custom Hook (useCurrencyInfo) for fetching exchange rates



📦 Installation

Clone the repo and install dependencies:

git clone https://github.com/your-username/currency-converter.git
cd currency-converter
npm install

▶️ Run the App

Start development server:

npm run dev


Build for production:

npm run build


Preview production build:

npm run preview

📂 Project Structure
currency-converter/
│── src/
│   ├── components/
│   │   └── InputBox.jsx     # Input field for currency + select
│   ├── hooks/
│   │   └── useCurrencyInfo.js  # Custom hook to fetch exchange rates
│   ├── App.jsx              # Main App
│   ├── main.jsx             # Entry point
│   └── index.css            # Tailwind styles
│
│── public/                  # Static assets
│── package.json
│── tailwind.config.js
│── vite.config.js

⚙️ Environment Setup

If your useCurrencyInfo.js uses a free API like ExchangeRate API
 or CurrencyAPI
, make sure to update the API endpoint in the hook:

const response = await fetch(
  `https://api.exchangerate.host/latest?base=${currency}`
);

🎨 Background Image

We used this Bitcoin image from Pexels as the background:
Bitcoin on Yellow Background

Direct image link (used in code):

https://images.pexels.com/photos/14891545/pexels-photo-14891545.jpeg

🙌 Credits
credits goes to Mr.Shaheer Khan
