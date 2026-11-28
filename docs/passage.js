"use strict";

// A fixed timetable keeps each design state reproducible offline.
const services = [
  { id: "ice-708", line: "ICE 708", destination: "Hamburg Hbf", time: "08:42", arrival: "10:29", platform: "8", via: [["09:35", "Ludwigslust"], ["09:49", "Büchen"]] },
  { id: "ice-503", line: "ICE 503", destination: "Leipzig Hbf", time: "08:51", arrival: "10:03", platform: "6", via: [["09:28", "Lutherstadt Wittenberg"]] },
  { id: "ic-2173", line: "IC 2173", destination: "Dresden Hbf", time: "09:04", arrival: "11:08", platform: "3", via: [["10:15", "Elsterwerda"]] },
  { id: "re-3112", line: "RE 3112", destination: "Stralsund Hbf", time: "09:18", arrival: "12:41", platform: "12", via: [["10:57", "Prenzlau"], ["12:19", "Greifswald"]] }
];

const screen = document.querySelector("#screen");
const simulate = document.querySelector("#simulate");
const notice = document.querySelector("#notice");
let changed = false;
let returnToId;
let boardScroll = 0;

function platformFor(service) {
  return changed && service === services[0] ? "11" : service.platform;
}

function platformLabel(service) {
  const platform = platformFor(service);
  return platform === service.platform ? "Platform " + platform : "Platform changed to " + platform;
}

function row(service) {
  return `<li><a class="row" href="#${service.id}" id="link-${service.id}">
    <time>${service.time}</time><span><strong>${service.destination}</strong><small>${service.line}</small></span>
    <span class="track" aria-label="Platform ${service.platform}">${service.platform}</span>
  </a></li>`;
}

function board() {
  const next = services[0];
  return `<div class="station-heading">
      <img src="berlin-hbf.webp" width="1400" height="1050" alt="Evening light under the glass roof of Berlin Hauptbahnhof">
      <div class="station-caption"><p>Departures from</p><h1 tabindex="-1">Berlin Hbf</h1></div>
    </div>
    <a class="ticket" href="#${next.id}" id="link-${next.id}">
      <div class="ticket-top"><span>Next departure</span><span class="service-id">${next.line}</span></div>
      <div class="next-line"><time class="ticket-time">${next.time}</time><span class="round-arrow" aria-hidden="true">↗</span></div>
      <div class="ticket-bottom"><strong class="destination">${next.destination}</strong><span class="platform-label ${changed ? "changed" : ""}">${platformLabel(next)}</span></div>
    </a>
    <section class="later" aria-labelledby="later-title"><div class="list-head"><h2 id="later-title">Later departures</h2><span>Platform</span></div>
    <ul class="departures">${services.slice(1).map(row).join("")}</ul></section>`;
}

function detail(service) {
  const platform = platformFor(service);
  const isChanged = platform !== service.platform;
  const stops = [[service.time, "Berlin Hbf"], ...service.via, [service.arrival, service.destination]];
  const [departureHour, departureMinute] = service.time.split(":").map(Number);
  const [arrivalHour, arrivalMinute] = service.arrival.split(":").map(Number);
  const travelMinutes = (arrivalHour - departureHour) * 60 + arrivalMinute - departureMinute;
  const duration = `${Math.floor(travelMinutes / 60)} h ${travelMinutes % 60} min`;
  return `<div class="detail-nav"><a class="back" href="#board">← Departures</a><span class="service-id">${service.line}</span></div>
    <div class="detail-heading"><p>From Berlin Hbf to</p><h1 tabindex="-1">${service.destination}</h1></div>
    <div class="assignment ${isChanged ? "changed" : ""}">
      <div class="sign-header"><span class="assignment-label">${isChanged ? "Platform changed" : "Departure platform"}</span><span class="departure-time">Departs ${service.time}</span></div>
      <div class="platform-numbers">
        ${isChanged ? `<span class="previous">Previously <s>${service.platform}</s></span><span class="change-arrow" aria-hidden="true">→</span>` : ""}
        <span class="current">${isChanged ? "Now" : ""}<strong aria-label="Platform ${platform}">${platform}</strong></span>
      </div>
    </div>
    <section class="itinerary" aria-labelledby="stops-title"><div class="list-head"><h2 id="stops-title">Your route</h2><span>${stops.length} stops</span></div>
    <ol class="stops">${stops.map(([time, name], index) => {
      const role = index === 0 ? "Departure" : index === stops.length - 1 ? "Arrival" : "";
      return `<li><span class="node" aria-hidden="true"></span><span>${name}${role ? `<small>${role}</small>` : ""}</span><time>${time}</time></li>`;
    }).join("")}</ol>
    <p class="journey-time"><span>Journey time</span><strong>${duration}</strong></p></section>`;
}

function render(navigation = false) {
  const service = services.find(item => "#" + item.id === location.hash);
  document.querySelector(".brand").hidden = Boolean(service);
  screen.innerHTML = service ? detail(service) : board();
  document.title = (service ? service.destination : "Berlin departures") + " · Passage · App Design Skill";
  simulate.textContent = changed ? "Restore original platform" : "Simulate platform change";
  simulate.setAttribute("aria-pressed", String(changed));
  // The fixture only changes the first train. Keep the control local to that context.
  simulate.hidden = Boolean(service && service !== services[0]);
  if (!navigation) return;
  if (service) {
    window.scrollTo(0, 0);
    screen.querySelector("h1").focus({ preventScroll: true });
  } else {
    const origin = document.getElementById("link-" + returnToId);
    (origin || screen.querySelector("h1")).focus({ preventScroll: true });
    window.scrollTo(0, boardScroll);
  }
}

screen.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (link.classList.contains("back")) {
    if (history.state?.fromBoard) {
      event.preventDefault();
      history.back();
    }
    return;
  }
  if (link.id.startsWith("link-")) {
    event.preventDefault();
    returnToId = link.hash.slice(1);
    boardScroll = window.scrollY;
    history.pushState({ fromBoard: true }, "", link.hash);
    render(true);
  }
});

simulate.addEventListener("click", () => {
  changed = !changed;
  render();
  notice.textContent = changed ? "ICE 708 now departs from platform 11, previously 8." : "ICE 708 restored to platform 8.";
});

window.addEventListener("hashchange", () => render(true));
render();
