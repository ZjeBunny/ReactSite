import type { Tournament } from '../data';
export default function TournamentCard({tournament, onChoose}:{tournament:Tournament;onChoose:(id:string)=>void}){
    const t=tournament; 
    const available=t.seats>0;
    return (
        <article className={`tournament ${available ? 'available' : 'unavailable'}`}>
            <img src={`./images/${t.image}.svg`} alt={`Ilustracja szachowa – ${t.name}`} />
            <div className="card-body">
                <span className="status">{available ? 'Dostępny' : 'Niedostępny'}</span>
                <h3>{t.name}</h3>
                <p>{t.city} · {t.date}</p>
                <div className="details">
                    <span>Tempo <b>{t.pace}</b></span>
                    <span>Pula nagród <b>{t.prize} zł</b></span>
                    <span>Wolne miejsca <b>{t.seats}</b></span>
                </div>
                    {available && t.seats<=5 && <p className="alert">Ostatnie miejsca!</p>}
                    <button disabled={!available} onClick={()=>onChoose(t.id)}>{available?'Wybierz turniej':'Lista zamknięta'}</button>
            </div>
        </article>
    )
}
