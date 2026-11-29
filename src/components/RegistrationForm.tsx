
import { useState, useRef } from 'react';
import type { FormEvent } from 'react';
import { tournaments } from '../data';

const initial = {
    fullName: '',
    email: '',
    password: '',
    rating: '',
    birthDate: ''
};

const levels = [
    'Początkujący',
    'Średniozaawansowany',
    'Zaawansowany'
];

const extras = [
    'Analiza partii',
    'Pakiet obiadowy',
    'Certyfikat uczestnictwa'
];

type Summary = {
    name: string;
    email: string;
    rating: string;
    birthDate: string;
    level: string;
    extras: string[];
    tournament: string;
};

type RegistrationFormProps = {
    selected: string;
};

export default function RegistrationForm({
    selected
}: RegistrationFormProps) {

    const [fields, setFields] = useState(initial);
    const [error, setError] = useState('');
    const [summary, setSummary] = useState<Summary | null>(null);

    const formRef = useRef<HTMLFormElement>(null);

    function update(key: keyof typeof initial, value: string) {
        setFields(old => ({
            ...old,
            [key]: value
        }));

        setSummary(null);
        setError('');
    }

    function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setSummary(null);
        setError('');

        const data = new FormData(e.currentTarget);

        const tournament = tournaments.find(
            t => t.id === data.get('tournament')
        );

        if (fields.fullName.trim().split(/\s+/).length < 2) {
            setError('Podaj imię i nazwisko zawodnika.');
            return;
        }

        if (fields.password.length < 8) {
            setError('Hasło musi mieć co najmniej 8 znaków.');
            return;
        }

        if (!tournament || tournament.seats === 0) {
            setError('Wybierz dostępny turniej.');
            return;
        }

        const today = new Date();

        const currentDate = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, '0'),
            String(today.getDate()).padStart(2, '0')
        ].join('-');

        if (fields.birthDate >= currentDate) {
            setError(
                'Data urodzenia musi być wcześniejsza niż dzisiaj.'
            );
            return;
        }

        if (
            tournament.id === 'rookie' &&
            Number(fields.rating) > 1400
        ) {
            setError(
                'Rookie Cup jest przeznaczony dla zawodników z rankingiem do 1400.'
            );
            return;
        }

        setSummary({
            name: fields.fullName.trim(),
            email: fields.email,
            rating: fields.rating,
            birthDate: fields.birthDate,
            level: String(data.get('level')),
            extras: data.getAll('extras').map(String),
            tournament: tournament.name
        });

        setFields(old => ({
            ...old,
            password: ''
        }));
    }

    function reset() {
        formRef.current?.reset();

        setFields(initial);
        setError('');
        setSummary(null);

        const select = formRef.current?.elements.namedItem(
            'tournament'
        ) as HTMLSelectElement | null;

        if (select) {
            select.value = '';
        }
    }

    return (
        <form
            ref={formRef}
            onSubmit={submit}
            onInvalid={() => setSummary(null)}
            onChange={() => {
                setSummary(null);
                setError('');
            }}
        >
            <div className="fields">

                <label htmlFor="fullName">
                    Imię i nazwisko

                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={fields.fullName}
                        onChange={e =>
                            update('fullName', e.target.value)
                        }
                        placeholder="Jan Kowalski"
                    />
                </label>

                <label htmlFor="email">
                    Adres e-mail

                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={fields.email}
                        onChange={e =>
                            update('email', e.target.value)
                        }
                        placeholder="jan@example.com"
                    />
                </label>

                <label htmlFor="password">
                    Hasło (min. 8 znaków)

                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        value={fields.password}
                        onChange={e =>
                            update('password', e.target.value)
                        }
                        autoComplete="new-password"
                    />
                </label>

                <label htmlFor="rating">
                    Ranking Elo (0 = brak)

                    <input
                        id="rating"
                        name="rating"
                        type="number"
                        min="0"
                        max="3000"
                        step="1"
                        required
                        value={fields.rating}
                        onChange={e =>
                            update('rating', e.target.value)
                        }
                    />
                </label>

                <label htmlFor="birthDate">
                    Data urodzenia

                    <input
                        id="birthDate"
                        name="birthDate"
                        type="date"
                        required
                        value={fields.birthDate}
                        onChange={e =>
                            update('birthDate', e.target.value)
                        }
                    />
                </label>

                <label htmlFor="tournament">
                    Turniej

                    <select
                        id="tournament"
                        name="tournament"
                        required
                        defaultValue={selected}
                    >
                        <option value="">
                            Wybierz turniej
                        </option>

                        {tournaments.map(t => (
                            <option
                                key={t.id}
                                value={t.id}
                                disabled={!t.seats}
                            >
                                {t.name}
                                {!t.seats ? ' – brak miejsc' : ''}
                            </option>
                        ))}
                    </select>
                </label>

            </div>

            <fieldset>
                <legend>Poziom gry</legend>

                {levels.map((level, i) => (
                    <label
                        className="choice"
                        key={level}
                        htmlFor={`level-${i}`}
                    >
                        <input
                            id={`level-${i}`}
                            type="radio"
                            name="level"
                            value={level}
                            required
                        />

                        {level}
                    </label>
                ))}
            </fieldset>

            <fieldset>
                <legend>
                    Opcje dodatkowe (opcjonalne)
                </legend>

                {extras.map((extra, i) => (
                    <label
                        className="choice"
                        key={extra}
                        htmlFor={`extra-${i}`}
                    >
                        <input
                            id={`extra-${i}`}
                            type="checkbox"
                            name="extras"
                            value={extra}
                        />

                        {extra}
                    </label>
                ))}
            </fieldset>

            <div className="actions">

                <button type="submit">
                    Zarejestruj się →
                </button>

                <button
                    type="button"
                    className="secondary"
                    onClick={reset}
                >
                    Wyczyść formularz
                </button>

            </div>

            {error && (
                <p className="error" role="alert">
                    {error}
                </p>
            )}

            {summary && (
                <section
                    className="summary"
                    aria-live="polite"
                >
                    <h3>✓ Rejestracja zakończona</h3>

                    <p>Zawodnik: {summary.name}</p>

                    <p>E-mail: {summary.email}</p>

                    <p>Ranking: {summary.rating}</p>

                    <p>Data urodzenia: {summary.birthDate}</p>

                    <p>Turniej: {summary.tournament}</p>

                    <p>Poziom: {summary.level}</p>

                    <p>
                        Opcje: {
                            summary.extras.length
                                ? summary.extras.join(', ')
                                : 'Brak wybranych opcji'
                        }
                    </p>

                    <small>
                        Rejestracja demonstracyjna – dane nie są wysyłane.
                    </small>
                </section>
            )}

        </form>
    );
}
