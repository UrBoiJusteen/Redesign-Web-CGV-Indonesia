/* ============ DATA CONTOH (ganti dengan data dari API) ============ */
const CINEMAS = [
  {id:'gi', name:'CGV Grand Indonesia', area:'Jakarta Pusat'},
  {id:'pp', name:'CGV Pacific Place',   area:'SCBD, Jakarta Selatan'},
  {id:'cp', name:'CGV Central Park',    area:'Jakarta Barat'},
  {id:'kc', name:'CGV Kuningan City',   area:'Jakarta Selatan'},
  {id:'kg', name:'CGV Kelapa Gading',   area:'Jakarta Utara'},
  {id:'cn', name:'CGV Cinere Bellevue', area:'Depok'}
];
const MOVIES = [
  {id:'mdpl', title:'3726 MDPL',          fmt:'2D',   age:'13+', c:['#D9481F','#3A0F0F']},
  {id:'haj',  title:'Hajatan Setan',      fmt:'2D',   age:'17+', c:['#E8301E','#4A0D10']},
  {id:'yn',   title:'Your Name',          fmt:'2D',   age:'SU',  c:['#FF8A3D','#8F1D14']},
  {id:'bs',   title:'Baby Shark',         fmt:'2D',   age:'SU',  c:['#FFA24D','#E8301E']},
  {id:'inv',  title:'Invinity Vision',    fmt:'4DX',  age:'13+', c:['#B81D17','#2B0B0D']},
  {id:'avg',  title:'Avengers: Doomsday', fmt:'IMAX', age:'13+', c:['#FF7A2E','#7A0F12']},
  {id:'art',  title:'CGV Arthouse',       fmt:'2D',   age:'SU',  c:['#B81D17','#3A0F0F']},
  {id:'f8',   title:'Judul Film 8',       fmt:'2D',   age:'13+', c:['#FF8A3D','#8F1D14']},
  {id:'f9',   title:'Judul Film 9',       fmt:'4DX',  age:'17+', c:['#D9481F','#4A0D10']},
  {id:'f10',  title:'Judul Film 10',      fmt:'2D',   age:'SU',  c:['#E8301E','#2B0B0D']}
];
// film yang tayang di tiap bioskop
const SHOWING = {
  gi:['mdpl','haj','yn','avg','inv','art'],
  pp:['mdpl','yn','avg','bs','art'],
  cp:['mdpl','haj','bs','avg','inv','f8'],
  kc:['haj','yn','avg','f9'],
  kg:['mdpl','bs','avg','inv','f10'],
  cn:['mdpl','haj','bs','yn']
};
const SHOWTIMES = {
  mdpl:['10:30','13:00','15:45','18:30','21:15'], haj:['11:15','14:00','16:45','19:30','22:00'],
  yn:['10:00','12:30','15:00','17:30','20:00'],   bs:['09:45','11:45','13:45','15:45'],
  inv:['12:00','14:45','17:30','20:15','22:45'],  avg:['10:15','13:30','16:45','20:00','23:30'],
  art:['13:15','16:00','19:15'], f8:['12:00','15:00','18:00','21:00'],
  f9:['11:00','14:00','17:00','20:00'], f10:['10:30','13:30','16:30','19:30']
};
