'use client';

import { useMemo, useRef, useState } from 'react';

const services = [
  {
    title: 'Масаж та міофасціальний реліз',
    description: 'Знімаємо напругу, покращуємо кровообіг та повертаємо свободу руху.',
    icon: '💆‍♀️'
  },
  {
    title: 'ЛФК та кінезіотерапія',
    description: 'Підбираємо вправи для відновлення після травм та профілактики болю.',
    icon: '🏃‍♂️'
  },
  {
    title: 'Фізіотерапевтичні процедури',
    description: 'Комбінуємо апаратні методи для швидшого загоєння та реабілітації.',
    icon: '✨'
  },
  {
    title: 'Консультація спеціаліста',
    description: 'Діагностика, рекомендації та план роботи під ваш запит.',
    icon: '🩺'
  }
];

type BookingForm = {
  name: string;
  phone: string;
  email: string;
  service: string;
  datetime: string;
  comment: string;
};

type FieldErrors = Partial<Record<keyof BookingForm, string>>;

const initialForm: BookingForm = {
  name: '',
  phone: '',
  email: '',
  service: '',
  datetime: '',
  comment: ''
};

export default function HomePage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<BookingForm>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const phoneLink = useMemo(() => 'tel:+380931234567', []);

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Вкажіть ваше ім’я.';
    }

    if (!form.phone.trim()) {
      nextErrors.phone = 'Телефон обов’язковий.';
    } else if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Перевірте формат телефону (мінімум 7 цифр).';
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Перевірте email або залиште поле порожнім.';
    }

    if (!form.service) {
      nextErrors.service = 'Оберіть послугу.';
    }

    if (!form.datetime) {
      nextErrors.datetime = 'Оберіть бажану дату та час.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    formRef.current?.reset();
    setForm(initialForm);
  };

  const handleChange = (field: keyof BookingForm) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const scrollToForm = () => {
    const section = document.getElementById('booking');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="flex min-h-screen flex-col">
      <header className="gradient-bg sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <div className="section flex items-center justify-between gap-3 py-4 sm:py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-xl text-white shadow-md">
              ⚡️
            </div>
            <div>
              <p className="text-sm font-semibold text-primary">Impuls</p>
              <p className="text-xs text-slate-500">Студія здорового руху</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a className="btn-secondary text-sm sm:text-base" href={phoneLink}>
              Подзвонити
            </a>
            <button className="btn-primary text-sm sm:text-base" onClick={scrollToForm}>
              Записатися
            </button>
          </div>
        </div>
      </header>

      <section className="section gradient-bg">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
              Тіло в тонусі · Рух без болю
            </p>
            <div>
              <h1 className="text-3xl font-bold leading-tight text-dark sm:text-4xl">
                Масаж, ЛФК та фізична терапія для вашого ритму життя
              </h1>
              <p className="mt-4 text-base text-slate-600 sm:text-lg">
                Команда Impuls допомагає зняти напругу, відновити рухливість та попередити травми. Працюємо з дорослими і дітьми, підбираємо індивідуальні протоколи.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="btn-primary" onClick={scrollToForm}>
                Записатися онлайн
              </button>
              <a className="btn-secondary" href={phoneLink}>
                Подзвонити зараз
              </a>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">🏅</span>
                <span>Сертифіковані терапевти</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">⏱️</span>
                <span>60-90 хвилинні сеанси</span>
              </div>
            </div>
          </div>
          <div className="card relative overflow-hidden p-6">
            <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-accent/40 blur-3xl" aria-hidden />
            <div className="absolute -bottom-8 -left-6 h-32 w-32 rounded-full bg-primary/30 blur-3xl" aria-hidden />
            <div className="relative space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-primary">Вільні слоти</p>
                <p className="text-xs text-slate-500">Оновлено щодня</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {['Пн 10:00', 'Вт 18:00', 'Ср 12:30', 'Чт 19:00', 'Пт 09:00', 'Сб 11:30'].map((slot) => (
                  <div key={slot} className="rounded-xl bg-white/80 px-4 py-3 shadow-sm ring-1 ring-slate-200">
                    <p className="font-semibold text-dark">{slot}</p>
                    <p className="text-xs text-slate-500">Стандартний прийом</p>
                  </div>
                ))}
              </div>
              <button className="btn-primary w-full" onClick={scrollToForm}>
                Обрати час
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="space-y-3">
          <h2 className="section-title">Послуги студії</h2>
          <p className="section-subtitle">Працюємо комплексно: від первинної консультації до підтримуючих програм.</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="card flex gap-4 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-xl">
                {service.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-dark">{service.title}</h3>
                <p className="text-sm text-slate-600">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section bg-white" id="booking">
        <div className="grid gap-10 lg:grid-cols-[1fr,1.1fr] lg:items-start">
          <div className="space-y-4">
            <h2 className="section-title">Записатися на прийом</h2>
            <p className="section-subtitle">
              Залиште дані, і ми підтвердимо запис телефоном або email. Бронювання доступне навіть з телефону — великі поля та контрастні кнопки спрощують навігацію.
            </p>
            <div className="card space-y-4 p-6 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 text-lg">ℹ️</span>
                <p>Усі персональні дані захищені та використовуються лише для підтвердження вашого візиту.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">☎️</div>
                <div>
                  <p className="font-semibold text-dark">Потрібна консультація?</p>
                  <a className="text-primary underline-offset-4 hover:underline" href={phoneLink}>
                    Подзвоніть, щоб підібрати послугу
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="card space-y-5 p-6" aria-label="Форма запису">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col" aria-live="polite">
                <span className="label">Ім’я*</span>
                <input
                  className="input-field"
                  name="name"
                  type="text"
                  placeholder="Як до вас звертатися"
                  value={form.name}
                  onChange={handleChange('name')}
                  required
                  minLength={2}
                />
                <p className="hint">Ми звертатимемось саме так.</p>
                {errors.name ? <p className="error">{errors.name}</p> : null}
              </label>

              <label className="flex flex-col" aria-live="polite">
                <span className="label">Телефон*</span>
                <input
                  className="input-field"
                  name="phone"
                  type="tel"
                  placeholder="+380 ___ ___ ___"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  required
                  inputMode="tel"
                />
                <p className="hint">Зателефонуємо для підтвердження.</p>
                {errors.phone ? <p className="error">{errors.phone}</p> : null}
              </label>

              <label className="flex flex-col" aria-live="polite">
                <span className="label">Email (опціонально)</span>
                <input
                  className="input-field"
                  name="email"
                  type="email"
                  placeholder="name@email.com"
                  value={form.email}
                  onChange={handleChange('email')}
                  inputMode="email"
                />
                <p className="hint">Для надсилання деталей візиту.</p>
                {errors.email ? <p className="error">{errors.email}</p> : null}
              </label>

              <label className="flex flex-col" aria-live="polite">
                <span className="label">Послуга*</span>
                <select
                  className="input-field"
                  name="service"
                  value={form.service}
                  onChange={handleChange('service')}
                  required
                >
                  <option value="">Оберіть зі списку</option>
                  {services.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
                <p className="hint">Допоможемо підібрати, якщо не впевнені.</p>
                {errors.service ? <p className="error">{errors.service}</p> : null}
              </label>
            </div>

            <label className="flex flex-col" aria-live="polite">
              <span className="label">Дата та час*</span>
              <input
                className="input-field"
                name="datetime"
                type="datetime-local"
                value={form.datetime}
                onChange={handleChange('datetime')}
                required
                min={new Date().toISOString().slice(0, 16)}
              />
              <p className="hint">Оберіть зручний слот, а ми підтвердимо.</p>
              {errors.datetime ? <p className="error">{errors.datetime}</p> : null}
            </label>

            <label className="flex flex-col" aria-live="polite">
              <span className="label">Коментар</span>
              <textarea
                className="input-field min-h-[120px] resize-none"
                name="comment"
                placeholder="Опишіть запит або симптоми"
                value={form.comment}
                onChange={handleChange('comment')}
              />
              <p className="hint">Наприклад: біль у попереку після тренування.</p>
            </label>

            <div className="flex flex-col gap-3">
              <button type="submit" className="btn-primary w-full">
                Надіслати заявку
              </button>
              <button type="button" className="btn-secondary w-full" onClick={() => scrollToForm()}>
                Повернутися до початку форми
              </button>
              {submitted ? (
                <p className="text-center text-sm font-semibold text-primary" role="status">
                  Дякуємо! Ми зв’яжемося з вами найближчим часом.
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </section>

      <section className="section gradient-bg" id="contacts">
        <div className="grid gap-8 lg:grid-cols-[1.1fr,1fr] lg:items-center">
          <div className="card space-y-4 p-6">
            <h2 className="section-title">Контакти</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-primary">Адреса</p>
                <p className="text-base text-dark">вул. Центральна 12, Київ</p>
                <a
                  className="text-sm text-primary underline-offset-4 hover:underline"
                  href="https://maps.google.com?q=Centralna+12+Kyiv"
                  target="_blank"
                  rel="noreferrer"
                >
                  Відкрити на мапі
                </a>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-primary">Графік</p>
                <p className="text-base text-dark">Пн-Пт: 08:00–20:00</p>
                <p className="text-base text-dark">Сб: 09:00–15:00</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-primary">Телефон</p>
                <a className="text-base font-semibold text-dark" href={phoneLink}>
                  +38 (093) 123 45 67
                </a>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-primary">Email</p>
                <a className="text-base text-dark" href="mailto:hello@impuls.ua">
                  hello@impuls.ua
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-slate-600">
              <span className="rounded-full bg-white px-3 py-2 shadow-sm">Безбар’єрний вхід</span>
              <span className="rounded-full bg-white px-3 py-2 shadow-sm">Паркування поруч</span>
              <span className="rounded-full bg-white px-3 py-2 shadow-sm">Wi‑Fi для клієнтів</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <a className="btn-primary" href={phoneLink}>
                Подзвонити
              </a>
              <button className="btn-secondary" onClick={scrollToForm}>
                Записатися
              </button>
            </div>
          </div>

          <div className="card overflow-hidden p-0">
            <iframe
              title="Impuls studio location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2539.954296542746!2d30.5205904!3d50.4493148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4ce516172c10f%3A0x2d3d7b3b0f62247c!2z0JrQvtC80YbRltCy0LXRgNC-0L3RgiDQk9C10YDQutC-0YfQvdC40Lkg0LPQsNGB0YLRgNC-0LzQsNGC0Ywg0YPQuy4sIDEyLCDQmtGA0LDRgNC40LvQsNC90ZbQstGB0YzQutC-0LPQviwgMDIwMDA!5e0!3m2!1suk!2sua!4v1685472000000!5m2!1suk!2sua"
              width="100%"
              height="100%"
              style={{ minHeight: 320, border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="section bg-dark text-white">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold">Готові відчути легкість руху?</h2>
            <p className="max-w-2xl text-slate-200">Натисніть, щоб записатися або отримати консультацію. Ми працюємо для вашого здоров’я кожного дня.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="btn-primary bg-white text-dark hover:bg-slate-100" onClick={scrollToForm}>
              Записатися
            </button>
            <a className="btn-secondary border-white text-white hover:bg-white/10" href={phoneLink}>
              Подзвонити
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
