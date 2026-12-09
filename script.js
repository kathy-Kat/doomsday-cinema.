const cinemas = [
  {id:"rosebank-mall",name:"Rosebank Mall",area:"Rosebank",address:"Rosebank Mall, 50 Bath Avenue",provider:"Ster-Kinekor",url:"https://www.sterkinekor.com/",type:"Cinema"},
  {id:"mall-of-africa",name:"Mall of Africa",area:"Midrand",address:"Mall of Africa, Magwa Crescent, Waterfall City",provider:"Ster-Kinekor",url:"https://www.sterkinekor.com/",type:"Cinema"},
  {id:"killarney-mall",name:"Killarney Mall",area:"Killarney",address:"Killarney Mall, 60 Riviera Road",provider:"CineCentre",url:"https://www.cinecentre.co.za/movies/Avengers-Doomsday?cid=0&movieid=5996",type:"Cinema"},
  {id:"sandton-city",name:"Sandton City",area:"Sandton",address:"Sandton City, Rivonia Road",provider:"Ster-Kinekor",url:"https://www.sterkinekor.com/",type:"Cinema"},
  {id:"hyde-park",name:"Hyde Park Corner",area:"Hyde Park",address:"Hyde Park Corner, 6th Road",provider:"Nu Metro",url:"https://numetro.co.za/",type:"Cinema"}
];

const dateSelect = document.querySelector("#dateSelect");
const cinemaSelect = document.querySelector("#cinemaSelect");
const cinemaDetails = document.querySelector("#cinemaDetails");
const sessionTitle = document.querySelector("#sessionTitle");
const bookButton = document.querySelector("#bookButton");
const selectionNote = document.querySelector("#selectionNote");
const cinemaGrid = document.querySelector("#cinemaGrid");

function localDateString(date){return date.toISOString().slice(0,10)}
function displayDate(dateString, options={weekday:"long",day:"numeric",month:"long"}) {
  return new Date(dateString+"T12:00:00").toLocaleDateString("en-ZA",options);
}
function populateDates(){
  for(let i=0;i<10;i++){
    const d=new Date(2026,11,18+i);
    const value=localDateString(d);
    const option=document.createElement("option");
    option.value=value;
    option.textContent=displayDate(value);
    dateSelect.appendChild(option);
  }
  dateSelect.value="2026-12-18";
}
function populateCinemas(){
  cinemas.forEach(cinema=>{
    const option=document.createElement("option");
    option.value=cinema.id;
    option.textContent=`${cinema.name} · ${cinema.area}`;
    cinemaSelect.appendChild(option);
  });
}
function selectedCinema(){return cinemas.find(c=>c.id===cinemaSelect.value)||cinemas[0]}
function bookingUrl(cinema){
  // CineCentre has a dedicated Doomsday listing. Other providers open their official booking portals.
  return cinema.url;
}
function updateBooking(){
  const cinema=selectedCinema();
  const date=dateSelect.value;
  const pretty=displayDate(date);
  sessionTitle.textContent=pretty;
  cinemaDetails.innerHTML=`<strong>${cinema.name}</strong> · ${cinema.address} · ${cinema.type}`;
  bookButton.href=bookingUrl(cinema);
  bookButton.setAttribute("aria-label",`Continue to ${cinema.provider} booking website for ${cinema.name}`);
  selectionNote.textContent=`Selected: ${pretty} at ${cinema.name}. Confirm the movie, showtime and seats on the cinema website.`;
}
function renderCards(){
  cinemaGrid.innerHTML=cinemas.map((cinema,index)=>`
    <article class="cinema-card">
      <div class="card-top"><span>${cinema.provider.toUpperCase()}</span><span class="card-number">0${index+1}</span></div>
      <h3>${cinema.name}</h3>
      <p>${cinema.address}, Johannesburg area</p>
      <div class="card-bottom"><span>${cinema.type} · ${cinema.area}</span><button class="card-select" data-cinema="${cinema.id}">SELECT ↗</button></div>
    </article>`).join("");
  cinemaGrid.querySelectorAll("[data-cinema]").forEach(button=>{
    button.addEventListener("click",()=>{
      cinemaSelect.value=button.dataset.cinema;
      updateBooking();
      document.querySelector("#showtimes").scrollIntoView({behavior:"smooth"});
    });
  });
}
populateDates();
populateCinemas();
renderCards();
dateSelect.addEventListener("change",updateBooking);
cinemaSelect.addEventListener("change",updateBooking);
updateBooking();

// Keep the footer copyright year current
const copyrightYear = document.getElementById("copyright-year");
if (copyrightYear) copyrightYear.textContent = new Date().getFullYear();
