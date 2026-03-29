import { BrowserRouter as Router, Routes, Route } from "react-router";

import Header from "./components/header";
import Footer from "./components/footer";

import HomePage from "./pages/home-page";
import AboutPage from "./pages/about-page";
import TodoPage from "./pages/Todo-page";
import CounterPage from "./pages/Counter-page";
import NotFoundPage from "./pages/notFound-page";
import PagesLayout from "./layouts/PagesLayout";

function App() {
  return (
    <Router>
      <Header />

      <main style={{ padding: "1rem" }}>
        <Routes>

          <Route element={<PagesLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/todos" element={<TodoPage />} />
            <Route path="/counter" element={<CounterPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
