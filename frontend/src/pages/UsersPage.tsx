import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteUser, fetchUsers, type UserDto } from "../api/client";
import Button from "../components/ui/Button";

export default function UsersPage() {
  const [users, setUsers] = useState<UserDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const loadUsers = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const list = await fetchUsers();
      setUsers(list);
    } catch {
      setError("Не удалось загрузить список пользователей.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadUsers();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Удалить пользователя?")) return;
    try {
      setDeletingId(id);
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch {
      // eslint-disable-next-line no-alert
      alert("Не удалось удалить пользователя");
    } finally {
      setDeletingId(null);
    }
  };

  const countLabel =
    users.length === 0
      ? "Пользователи пока не зарегистрированы"
      : `Всего пользователей: ${users.length}`;

  return (
    <div className="flex justify-center px-4 py-10">
      <div className="w-full max-w-5xl rounded-[32px] border border-white/80 bg-white/95 px-6 pb-8 pt-7 shadow-[0_18px_40px_rgba(15,23,42,0.18)] backdrop-blur-sm md:px-10">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Зарегистрированные пользователи
            </h1>
            <p className="mt-2 text-sm text-slate-600 md:text-base">
              Здесь отображаются все пользователи, успешно прошедшие двухшаговую регистрацию.
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
              {countLabel}
            </p>
          </div>
          <Link to="/register">
            <Button
              variant="primary"
              size="md"
              className="bg-gradient-to-b from-kw-primary to-[#204bd8] hover:from-kw-primary-hover hover:to-[#2552e5] shadow-[0_8px_20px_rgba(37,99,235,0.45)]"
            >
              Новая регистрация
            </Button>
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/60 shadow-inner">
          <div className="grid grid-cols-[2fr,2fr,1fr] border-b border-slate-200 bg-slate-100/80 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600">
            <div>E-mail (логин)</div>
            <div>Имя</div>
            <div className="text-right">Действия</div>
          </div>

          {isLoading ? (
            <div className="px-5 py-8 text-center text-sm text-slate-500">Загрузка...</div>
          ) : error ? (
            <div className="px-5 py-8 text-center text-sm text-red-600">{error}</div>
          ) : users.length === 0 ? (
            <div className="px-5 py-8 text-center text-sm text-slate-500">
              Пока нет ни одного пользователя.
            </div>
          ) : (
            <ul className="divide-y divide-slate-200/80">
              {users.map((user, index) => (
                <li
                  key={user.id}
                  className={`grid grid-cols-[2fr,2fr,1fr] items-center px-5 py-3.5 text-sm ${
                    index % 2 === 0 ? "bg-white/80" : "bg-slate-50/80"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-kw-primary to-[#204bd8] text-xs font-semibold text-white shadow-sm">
                      {user.name ? user.name.charAt(0).toUpperCase() : "?"}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate font-medium text-slate-900">{user.email}</div>
                    </div>
                  </div>
                  <div className="truncate text-slate-800">{user.name}</div>
                  <div className="flex justify-end">
                    <Button
                      variant="gray"
                      size="sm"
                      className="shadow-[0_3px_8px_rgba(148,163,184,0.5)] hover:shadow-[0_4px_10px_rgba(148,163,184,0.7)]"
                      onClick={() => handleDelete(user.id)}
                      disabled={deletingId === user.id}
                    >
                      {deletingId === user.id ? "Удаление..." : "Удалить"}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

