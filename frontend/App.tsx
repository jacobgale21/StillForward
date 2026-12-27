// frontend/src/App.tsx
import { NavLink, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage.tsx";

export default function App() {
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </>
  );
}
