export const tournaments = [
 {id:'winter', name:'Winter Chess Open', city:'Białystok', date:'12.12.2026', pace:'15 + 10', prize:2000, seats:18, image:'winter'},
 {id:'blitz', name:'Midnight Blitz', city:'Warszawa', date:'19.12.2026', pace:'3 + 2', prize:1500, seats:4, image:'blitz'},
 {id:'masters', name:'Podlasie Masters', city:'Białystok', date:'09.01.2027', pace:'90 + 30', prize:5000, seats:0, image:'masters'},
 {id:'rookie', name:'Rookie Cup', city:'Łomża', date:'23.01.2027', pace:'10 + 5', prize:800, seats:32, image:'rookie'},
];
export type Tournament = typeof tournaments[number];
