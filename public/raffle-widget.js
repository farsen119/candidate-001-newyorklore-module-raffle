// raffle-widget.js - Uses your fetchRaffleStatus() and postRaffleEntry()

import { fetchRaffleStatus, postRaffleEntry } from './index.js';

// --- Styling ---
const style = document.createElement('style');
style.textContent = `
.raffle-widget-collapsed {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 50px;
  height: 50px;
  border-radius: 8px;
  background: #FFCC00;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  cursor: pointer;
  z-index: 1000;
  animation: fadeIn 0.3s ease-out;
}
.raffle-widget-expanded {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 300px;
  height: 350px;
  border-radius: 16px;
  background: #003366;
  color: #fff;
  box-shadow: 0 4px 24px rgba(0,0,0,0.3);
  padding: 24px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  animation: fadeIn 0.3s ease-out;
  font-family: 'Montserrat', 'Open Sans', sans-serif;
}
.raffle-widget-btn {
  background: #FFCC00;
  color: #003366;
  border: none;
  border-radius: 8px;
  padding: 12px;
  font-weight: bold;
  font-size: 1rem;
  margin-bottom: 16px;
  box-shadow: 0 0 8px #FFCC00;
  transition: transform 0.1s;
  cursor: pointer;
}
.raffle-widget-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.raffle-widget-btn-outline {
  background: none;
  color: #FFCC00;
  border: 2px solid #FFCC00;
  border-radius: 8px;
  padding: 12px;
  font-weight: bold;
  font-size: 1rem;
  margin-bottom: 16px;
  transition: transform 0.1s;
  cursor: pointer;
}
.raffle-widget-btn-outline:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.raffle-widget-btn:active,
.raffle-widget-btn-outline:active {
  transform: scale(0.96);
}
.raffle-success {
  background: rgba(46, 204, 113, 0.2);
  border: 1px solid #2ecc71;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 16px;
  text-align: center;
  color: #2ecc71;
  font-size: 0.9rem;
  animation: slideIn 0.3s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95);}
  to { opacity: 1; transform: scale(1);}
}
@keyframes slideIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);

// --- State ---
let tickets = 0;
let loading = false;
let paymentLoading = false;
let showSuccess = false;
let lastAction = '';

// --- API Functions ---
async function loadRaffleStatus() {
  try {
    const status = await fetchRaffleStatus();
    tickets = status.tickets || 0;
    renderWidget();
  } catch (error) {
    console.error('Failed to load raffle status:', error);
  }
}

async function joinRaffle() {
  if (loading || paymentLoading) return;
  
  loading = true;
  renderWidget();
  
  try {
    const result = await postRaffleEntry();
    tickets = result.tickets || tickets + 1;
    lastAction = 'join';
    showSuccess = true;
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      showSuccess = false;
      renderWidget();
    }, 3000);
    
  } catch (error) {
    console.error('Failed to join raffle:', error);
  } finally {
    loading = false;
    renderWidget();
  }
}

async function processPayment() {
  if (loading || paymentLoading) return;
  
  paymentLoading = true;
  renderWidget();
  
  try {
    // Simulate payment delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const result = await postRaffleEntry();
    tickets = result.tickets || tickets + 1;
    lastAction = 'payment';
    showSuccess = true;
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      showSuccess = false;
      renderWidget();
    }, 3000);
    
  } catch (error) {
    console.error('Payment failed:', error);
  } finally {
    paymentLoading = false;
    renderWidget();
  }
}

// --- Render Function ---
function renderWidget() {
  const old = document.getElementById('raffle-widget-root');
  if (old) old.remove();

  const root = document.createElement('div');
  root.id = 'raffle-widget-root';

  // Collapsed state
  if (!window.raffleWidgetExpanded) {
    const collapsed = document.createElement('div');
    collapsed.className = 'raffle-widget-collapsed';
    collapsed.title = `Open Raffle (${tickets} tickets)`;
    collapsed.innerHTML = `
      <svg width="32" height="32" viewBox="0 0 24 24" fill="#003366">
        <rect x="2" y="7" width="20" height="10" rx="4" fill="#FFCC00" stroke="#003366" stroke-width="2"/>
        <circle cx="7" cy="12" r="1.5" fill="#003366"/>
        <circle cx="12" cy="12" r="1.5" fill="#003366"/>
        <circle cx="17" cy="12" r="1.5" fill="#003366"/>
      </svg>
    `;
    
    // Add ticket badge if user has tickets
    if (tickets > 0) {
      const badge = document.createElement('div');
      badge.style.cssText = `
        position: absolute;
        top: -8px;
        right: -8px;
        background: #e74c3c;
        color: white;
        border-radius: 50%;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: bold;
        border: 2px solid white;
      `;
      badge.textContent = tickets > 99 ? '99+' : tickets;
      collapsed.style.position = 'relative';
      collapsed.appendChild(badge);
    }
    
    collapsed.onclick = () => {
      window.raffleWidgetExpanded = true;
      renderWidget();
    };
    root.appendChild(collapsed);
    document.body.appendChild(root);
    return;
  }

  // Expanded state
  const expanded = document.createElement('div');
  expanded.className = 'raffle-widget-expanded';

  // Header
  const header = document.createElement('div');
  header.style.display = "flex";
  header.style.justifyContent = "space-between";
  header.style.alignItems = "center";
  header.innerHTML = `
    <h3 style="color:#FFCC00;font-weight:bold;margin:0;">🎟️ Raffle Tickets</h3>
    <button style="background:none;border:none;color:#FFCC00;font-size:1.5rem;cursor:pointer;padding:4px;" title="Close">&times;</button>
  `;
  header.querySelector('button').onclick = () => {
    window.raffleWidgetExpanded = false;
    renderWidget();
  };
  expanded.appendChild(header);

  // Success message
  if (showSuccess) {
    const success = document.createElement('div');
    success.className = 'raffle-success';
    success.textContent = lastAction === 'payment' 
      ? '✅ Payment successful! Ticket added.' 
      : '🎉 Successfully joined! Ticket added.';
    expanded.appendChild(success);
  }

  // Ticket count display
  const center = document.createElement('div');
  center.style.margin = "32px 0";
  center.style.textAlign = "center";
  center.innerHTML = `<p style="font-size:1.5rem;">You have <span style="color:#FFCC00;font-weight:bold;">${tickets}</span> ${tickets === 1 ? 'ticket' : 'tickets'}.</p>`;
  expanded.appendChild(center);

  // Action buttons container
  const actions = document.createElement('div');
  actions.style.marginTop = 'auto';

  // Join button
  const joinBtn = document.createElement('button');
  joinBtn.className = 'raffle-widget-btn';
  joinBtn.textContent = loading ? "Joining..." : "Join the Raffle";
  joinBtn.disabled = loading || paymentLoading;
  joinBtn.onclick = joinRaffle;
  actions.appendChild(joinBtn);

  // Payment button  
  const payBtn = document.createElement('button');
  payBtn.className = 'raffle-widget-btn-outline';
  payBtn.textContent = paymentLoading ? "Processing..." : "Proceed to Payment ($1)";
  payBtn.disabled = loading || paymentLoading;
  payBtn.onclick = processPayment;
  actions.appendChild(payBtn);

  expanded.appendChild(actions);
  root.appendChild(expanded);
  document.body.appendChild(root);
}

// --- Initialize ---
window.raffleWidgetExpanded = false;

// Load initial status and render
loadRaffleStatus();

// Refresh status every 5 seconds (optional)
setInterval(() => {
  if (!loading && !paymentLoading) {
    loadRaffleStatus();
  }
}, 5000);

// --- Debug helpers ---
window.raffleDebug = {
  getCurrentTickets: () => tickets,
  refresh: loadRaffleStatus,
  expand: () => {
    window.raffleWidgetExpanded = true;
    renderWidget();
  }
};