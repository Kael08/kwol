import { Routes, Route, Navigate, Link } from "react-router-dom";
import RegistrationPage from "./pages/RegistrationPage";
import UsersPage from "./pages/UsersPage";
import FirstIcon from "../first_icon.png";
import SecondIcon from "../second_icon.png";

function AppHeader() {
  return (
    <header className="bg-white shadow-header">
      <div className="mx-auto flex h-[52px] w-full max-w-[1920px] items-center px-4 sm:h-[72px] sm:px-16 lg:px-36">
        <div className="flex w-full items-center justify-between">
          <Link to="/register" className="flex items-center justify-center sm:justify-start">
            <div className="flex h-10 w-[114px] items-center justify-start">
              <span className="text-[26px] font-black leading-none tracking-tight text-kw-primary">
                kwol
              </span>
            </div>
          </Link>

        <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Поиск"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-kw-gray-btn shadow-sm transition hover:translate-y-[1px] hover:bg-kw-gray-btn-hover"
            >
              <img src={SecondIcon} alt="Search" className="h-4 w-4 object-contain" />
            </button>
            <button
              type="button"
              aria-label="Профиль"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-kw-gray-btn shadow-sm transition hover:translate-y-[1px] hover:bg-kw-gray-btn-hover"
            >
              <img src={FirstIcon} alt="User" className="h-4 w-4 object-contain" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#eef3ff] via-kw-bg to-[#d7ddff]">
      <AppHeader />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/register" replace />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="*" element={<Navigate to="/register" replace />} />
        </Routes>
      </main>
    </div>
  );
}

