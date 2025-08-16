let tickets = parseInt(localStorage.getItem("raffleTickets")) || 0;

export function getRaffleStatus() {
  return { tickets };
}

export function setRaffleEntry() {
  tickets += 1;
  localStorage.setItem("raffleTickets", tickets); // persist to storage
  return { tickets };
}
