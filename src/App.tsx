import {useState} from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import TournamentCard from './components/TournamentCard';
import RegistrationForm from './components/RegistrationForm';
import {tournaments} from './data';
import './App.css';
export default function App(){const [selection,setSelection]=useState({id:'',version:0});function choose(id:string){setSelection(s=>({id,version:s.version+1}));document.getElementById('rejestracja')?.scrollIntoView({behavior:'smooth'});}
 return (
 <><Header/>
 <main id="top">
    <section className="hero">
        <div>
            <p className="eyebrow">TWÓJ NASTĘPNY RUCH</p>
            <h1>Każdy ruch<br/>ma <em>znaczenie.</em></h1>
            <p>Zmierz się z innymi zawodnikami, rozwijaj strategię i walcz o zwycięstwo. Znajdź swój następny turniej.</p>
            <a className="button" href="#turnieje">Odkryj turnieje ↓</a>
        </div>
        <img src="./images/hero.svg" alt="Artystyczna ilustracja królewskich figur na szachownicy"/>
    </section>
    <section id="turnieje">
        <p className="eyebrow">KALENDARZ ROZGRYWEK</p>
        <div className="section-title">
            <h2>Nadchodzące turnieje</h2>
            <span>Liczba turniejów: {tournaments.length}</span>
        </div>
        <div className="cards">{tournaments.map(t=><TournamentCard key={t.id} tournament={t} onChoose={choose}/>)}</div>
    </section>
    <section id="rejestracja" className="registration">
        <div>
            <p className="eyebrow">DOŁĄCZ DO GRY</p>
            <h2>Zarezerwuj swoje miejsce.</h2>
            <p>Wypełnij formularz, wybierz turniej i przygotuj się na pierwszą rundę.</p>
            <p className="note">♟ Projekt demonstracyjny. Wpisuj wyłącznie dane testowe.</p>
        </div>
        <RegistrationForm key={selection.version} selected={selection.id}/>
    </section>
 </main>
<Footer/></>
)}
