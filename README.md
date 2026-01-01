# 🗳️ Votes App

A modern, real-time voting application built with **React**, **TypeScript**, and **Tailwind CSS**. Create polls, share them, and watch the results roll in!

## 📸 Screenshots

<table>
  <tr>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=1Ji5W5-nN04gH5zI3ybX0_p24oovEAjDz&sz=w800" alt="screenshot1" /></td>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=1KjfNVMbx5_w4wKF59q48I4SrBAojcttA&sz=w800" alt="screenshot2" /></td>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=1ADUq6TkKbGPX-1E0Ynub11_DODggxZM_&sz=w800" alt="screenshot3" /></td>
  </tr>
  <tr>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=15KyYaghAZ3-2yfuFZMypYB3KD9TedEoC&sz=w800" alt="screenshot4" /></td>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=1H8HEVUogPoOGqqGxQFlZ9FH9flcdvBy4&sz=w800" alt="screenshot5" /></td>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=1Q2o2DQARBIyqwzOK-S_y0HMRvAm8VAMQ&sz=w800" alt="screenshot6" /></td>
  </tr>
  <tr>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=1FyakC52-kilbRMxUyAkbaaNMCO7-J8v_&sz=w800" alt="screenshot7" /></td>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=1srWXzWAzBtWefhhJULdjOKRzu3X_ggeA&sz=w800" alt="screenshot8" /></td>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=1xsJ_r7MbmLAIylLkZ7O12eb5X3cYWoi2&sz=w800" alt="screenshot9" /></td>
  </tr>
  <tr>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=150vxko34mghYtjr-LPhqzOjUEgObnQqm&sz=w800" alt="screenshot10" /></td>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=1UbtVq57DOzfO0T0fGIhqruwDCeew538z&sz=w800" alt="screenshot11" /></td>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=12kGQ_0shtaHpxZhA2TaJWk48Mut4NDOw&sz=w800" alt="screenshot12" /></td>
  </tr>
  <tr>
    <td width="33%"><img src="https://drive.google.com/thumbnail?id=1EWJAvSc8raxGSY3UgtWsRZdTZL1wTpGG&sz=w800" alt="screenshot13" /></td>
  </tr>
</table>

## 🚀 Features

- **Create Polls:** Easily create custom polls with multiple options.
- **Vote:** Simple and intuitive voting interface.
- **Real-time Results:** View poll results instantly via **WebSockets** with visual progress bars.
- **Responsive Design:** A seamless experience on both desktop and mobile devices.
- **Loading States:** Smooth skeleton screens while data is fetching.
- **Error Handling:** User-friendly 404 page for unknown routes.

## 🛠️ Technology Stack

- **Frontend Framework:** [React](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Routing:** [React Router](https://reactrouter.com/)
- **Forms:** [React Hook Form](https://react-hook-form.com/)
- **Linting:** [ESLint](https://eslint.org/)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## ⚙️ Environment Setup

Create a `.env` file in the root directory of the project. You can use the example below as a reference:

```env
VITE_API_URL=http://localhost:3000
VITE_API_URL_PATH=/api/v1/votes  # Adjust based on your API path
VITE_API_URL_WS=ws://localhost:3000/ws
```

> **Note:** The `VITE_API_KEY` is currently commented out in the code but may be required if authentication is enabled in the future.

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/fsialer/vote-app.git
   cd votes-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create your `.env` file as described in the **Environment Setup** section.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 📜 Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the app for production.
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm run preview`: Preview the production build locally.

## 📂 Project Structure

```
src/
├── assets/       # Static assets (images, fonts)
├── components/   # Reusable UI components (Skeleton, Modal, Timer, etc.)
├── hooks/        # Custom React hooks (useGetPool, useWebSocket, etc.)
├── layouts/      # Layout components
├── mock/         # Mock data for testing/development
├── models/       # TypeScript interfaces and types
├── pages/        # Main pages (VotePage, ResultPage, Error404)
├── routes/       # Router configuration
├── sections/     # Page sections (Hero, VoteSection, ResultSection)
├── utils/        # Utility functions (GetEnvironment, formatting dates)
├── App.tsx       # Main App component
└── main.tsx      # Entry point
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
