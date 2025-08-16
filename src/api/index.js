// index.js

const MOCK_USER_ID = 123;
const BASE_URL = 'http://localhost:5000'; // <-- Add this line

export async function fetchRaffleStatus() {
  try {
    const response = await fetch(`${BASE_URL}/api/raffle-status?userId=${MOCK_USER_ID}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch raffle status:", error);
    throw error;
  }
}

export async function postRaffleEntry() {
  try {
    const response = await fetch(`${BASE_URL}/api/raffle-entry`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId: MOCK_USER_ID }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to post raffle entry:", error);
    throw error;
  }
}