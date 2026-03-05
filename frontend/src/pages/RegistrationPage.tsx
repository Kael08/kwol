import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import { registerUser } from "../api/client";

type Step = 1 | 2;

type FormState = {
  email: string;
  name: string;
  password: string;
  accepted: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type PasswordStrength = "weak" | "medium" | "strong";

function getPasswordStrength(password: string): PasswordStrength {
  let points = 0;

  if (password.length >= 8) points += 1;
  if (password.length >= 12) points += 1;
  if (/[a-z]/.test(password)) points += 1;
  if (/[A-Z]/.test(password)) points += 1;
  if (/[0-9]/.test(password)) points += 1;
  if (/[^A-Za-z0-9]/.test(password)) points += 1;

  if (points >= 5) return "strong";
  if (points >= 3) return "medium";
  return "weak";
}

function validateStep1(state: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!state.email) {
    errors.email = "E-mail обязателен";
  } else if (!emailRegex.test(state.email)) {
    errors.email = "Некорректный формат e-mail";
  }
  if (!state.accepted) {
    errors.accepted = "Необходимо согласиться с условиями";
  }
  return errors;
}

function validateStep2(state: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!state.name) {
    errors.name = "Имя обязательно";
  }
  if (!state.password) {
    errors.password = "Пароль обязателен";
  } else if (state.password.length < 6) {
    errors.password = "Пароль должен быть не короче 6 символов";
  } else if (!/^[A-Za-z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]+$/.test(state.password)) {
    errors.password = "Пароль должен содержать только латинские символы";
  } else {
    const strength = getPasswordStrength(state.password);
    if (strength === "weak") {
      errors.password =
        "Пароль слишком простой. Добавьте заглавные буквы, цифры и специальные символы.";
    }
  }
  return errors;
}

export default function RegistrationPage() {
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormState>({
    email: "",
    name: "",
    password: "",
    accepted: false
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (field: keyof FormState, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setApiError(null);
  };

  const handleNext = () => {
    const stepErrors = validateStep1(form);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setStep(2);
  };

  const handleSubmit = async () => {
    const stepErrors = { ...validateStep1(form), ...validateStep2(form) };
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      setApiError(null);
      await registerUser({
        email: form.email,
        name: form.name,
        password: form.password
      });
      navigate("/users");
    } catch (error: any) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else if (error.response?.data?.message) {
        setApiError(error.response.data.message);
      } else {
        setApiError("Не удалось завершить регистрацию. Повторите попытку позже.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const isStep1 = step === 1;
  const passwordStrength: PasswordStrength | null =
    step === 2 && form.password ? getPasswordStrength(form.password) : null;

  return (
    <div className="flex min-h-[calc(100vh-72px)] items-center justify-center px-4 py-10">
      {/* Карточка регистрации */}
      <div className="w-full max-w-[536px] rounded-[48px] border border-white/70 bg-white/95 px-10 pb-10 pt-12 shadow-[0_18px_40px_rgba(15,23,42,0.18)] backdrop-blur-sm transition-transform transition-shadow duration-200 hover:-translate-y-[2px] hover:shadow-[0_24px_60px_rgba(15,23,42,0.25)]">
        <h1 className="mb-8 text-center text-3xl font-semibold text-slate-900 md:text-[32px]">
          Регистрация
        </h1>

        {isStep1 ? (
          <>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700">
                  Корпоративный e-mail
                </label>
                <div
                  className={`flex h-[60px] items-center rounded-[16px] border px-4 text-sm shadow-[0_1px_0_rgba(255,255,255,0.7)] ${
                    errors.email
                      ? "border-red-400 bg-red-50/40"
                      : "border-slate-200 bg-slate-50/90"
                  } focus-within:border-kw-primary focus-within:bg-white focus-within:shadow-[0_0_0_1px_rgba(37,99,235,0.35)] transition-colors transition-shadow duration-150`}
                >
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="Введите почту"
                  className="h-full w-full bg-transparent outline-none placeholder:text-slate-400"
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              <label className="flex cursor-pointer items-start gap-2 text-xs text-slate-700 md:text-sm">
                <input
                  type="checkbox"
                  checked={form.accepted}
                  onChange={(e) => handleChange("accepted", e.target.checked)}
                  className="mt-[2px] h-3.5 w-3.5 rounded border border-kw-primary text-kw-primary focus:ring-kw-primary"
                />
                <span>
                  Я подтверждаю согласие с{" "}
                  <button
                    type="button"
                    className="text-kw-primary underline underline-offset-2"
                    onClick={() => setIsPolicyOpen(true)}
                  >
                    политикой конфиденциальности
                  </button>
                </span>
              </label>
              {errors.accepted && (
                <p className="text-xs text-red-600">{errors.accepted}</p>
              )}

              {apiError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {apiError}
                </div>
              )}
            </div>

            <div className="mt-6 space-y-3">
              <Button
                variant="primary"
                size="lg"
                className="w-full h-[60px] text-sm bg-gradient-to-b from-kw-primary to-[#204bd8] hover:from-kw-primary-hover hover:to-[#2552e5] shadow-[0_10px_25px_rgba(37,99,235,0.45)] hover:shadow-[0_14px_32px_rgba(37,99,235,0.55)] transition-all duration-200"
                onClick={handleNext}
              >
                Продолжить
              </Button>
              <Button
                variant="gray"
                size="lg"
                className="w-full h-[60px] text-sm shadow-[0_4px_12px_rgba(148,163,184,0.35)] hover:shadow-[0_6px_16px_rgba(148,163,184,0.5)] transition-all duration-200"
                type="button"
                onClick={() => navigate("/users")}
              >
                Войти
              </Button>
            </div>

            <p className="mt-6 text-center text-[11px] text-slate-500">
              Возникли вопросы или что-то сломалось?{" "}
              <a
                href="https://t.me/kael5567#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-kw-primary underline underline-offset-2"
              >
                Вступай в чат и задавай вопросы
              </a>
            </p>
          </>
        ) : (
          <>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700">
                  Имя
                </label>
                <div
                  className={`flex h-[60px] items-center rounded-[16px] border px-4 text-sm shadow-[0_1px_0_rgba(255,255,255,0.7)] ${
                    errors.name
                      ? "border-red-400 bg-red-50/40"
                      : "border-slate-200 bg-slate-50/90"
                  } focus-within:border-kw-primary focus-within:bg-white focus-within:shadow-[0_0_0_1px_rgba(37,99,235,0.35)] transition-colors transition-shadow duration-150`}
                >
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Как к вам обращаться"
                  className="h-full w-full bg-transparent outline-none placeholder:text-slate-400"
                  />
                </div>
                {errors.name && (
                  <p className="text-xs text-red-600">{errors.name}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700">
                  Пароль
                </label>
                <div
                  className={`relative flex h-[60px] items-center rounded-[16px] border px-4 pr-12 text-sm shadow-[0_1px_0_rgba(255,255,255,0.7)] ${
                    errors.password
                      ? "border-red-400 bg-red-50/40"
                      : "border-slate-200 bg-slate-50/90"
                  } focus-within:border-kw-primary focus-within:bg-white focus-within:shadow-[0_0_0_1px_rgba(37,99,235,0.35)] transition-colors transition-shadow duration-150`}
                >
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    placeholder="Минимум 6 символов, латиница"
                    className="h-full w-full bg-transparent outline-none placeholder:text-slate-400"
                  />
                    <button
                      type="button"
                      aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                      className="absolute right-3 flex h-7 w-7 items-center justify-center rounded-full text-slate-500 hover:bg-slate-200/70"
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? "🙈" : "👁"}
                    </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-red-600">{errors.password}</p>
                )}
                {!errors.password && passwordStrength && (
                  <p
                    className={`text-xs ${
                      passwordStrength === "strong"
                        ? "text-emerald-600"
                        : passwordStrength === "medium"
                        ? "text-amber-600"
                        : "text-red-600"
                    }`}
                  >
                    {passwordStrength === "strong"
                      ? "Сильный пароль"
                      : passwordStrength === "medium"
                      ? "Неплохой пароль, можно усилить"
                      : "Слабый пароль"}
                  </p>
                )}
              </div>

              {apiError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {apiError}
                </div>
              )}
            </div>

            <div className="mt-6 space-y-3">
              <Button
                variant="primary"
                size="lg"
                className="w-full h-[60px] text-sm bg-gradient-to-b from-kw-primary to-[#204bd8] hover:from-kw-primary-hover hover:to-[#2552e5] shadow-[0_10px_25px_rgba(37,99,235,0.45)] hover:shadow-[0_14px_32px_rgba(37,99,235,0.55)] disabled:shadow-none transition-all duration-200"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Регистрация..." : "Завершить регистрацию"}
              </Button>
              <Button
                variant="gray"
                size="lg"
                className="w-full h-[60px] text-sm shadow-[0_4px_12px_rgba(148,163,184,0.35)] hover:shadow-[0_6px_16px_rgba(148,163,184,0.5)] disabled:shadow-none transition-all duration-200"
                onClick={() => setStep(1)}
                disabled={isSubmitting}
              >
                Назад
              </Button>
            </div>
          </>
        )}
      </div>

      {/* Модальное окно политики конфиденциальности */}
      {isPolicyOpen && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
              Политика конфиденциальности
            </h2>
            <div className="max-h-[60vh] space-y-3 overflow-y-auto text-sm text-slate-700">
              <p>
                Здесь может располагаться текст политики конфиденциальности с описанием того,
                какие данные собираются, как они обрабатываются и хранятся.
              </p>
              <p>
                В боевом приложении этот текст обычно загружается с сервера или хранится в
                отдельном markdown/HTML-файле.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <Button variant="primary" size="md" onClick={() => setIsPolicyOpen(false)}>
                Закрыть
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

