// This function simulates creating a new user profile
export const createFoundersProfile = async (userId) => {
    // In a real application, you would make an API call to a secure backend endpoint.
    // The server would then verify the payment with Stripe and create a new user profile
    // in your database.

    // For this example, we will just log a message to the console.
    console.log(`Mock user profile created for userId: ${userId}`);

    // You could also mock a database interaction here.
    // For example, if you were using a file-based JSON database (like in your setup),
    // you could mock an API call to add a new 'users' entry.
    /*
    const response = await fetch('/your-backend-api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userId,
            membership: 'founders-access',
            createdAt: new Date().toISOString()
        })
    });
    return response.json();
    */
    
    // We return a Promise to simulate an async operation.
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ success: true, message: "Profile created" });
        }, 500);
    });
};

const API_BASE_URL = import.meta.env.VITE_API_URL;

const STORIES_API_ENDPOINT = `${API_BASE_URL}/stories`;

// CREATE - Add a new story
export const addstories = async (storiesData) => {
  try {
    console.log('Adding story with data:', storiesData);

    const response = await fetch(STORIES_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: storiesData.name,
        email: storiesData.email,
        title: storiesData.title,
        body: storiesData.body,
        badge: storiesData.badge,
        media: storiesData.media ? {
          publicId: storiesData.media.publicId,
          url: storiesData.media.url,
          fileType: storiesData.media.fileType,
          format: storiesData.media.format
        } : null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        id: Date.now().toString()
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('Story added successfully:', result);
    return result;
  } catch (error) {
    console.error('Error adding story:', error);
    return null;
  }
};

// READ - Get all stories
export const getAllstories = async () => {
  try {
    const response = await fetch(STORIES_API_ENDPOINT);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const stories = await response.json();
    return stories;
  } catch (error) {
    console.error('Error fetching stories:', error);
    return [];
  }
};

// READ - Get single story by ID
export const getstoriesById = async (id) => {
  try {
    const response = await fetch(`${STORIES_API_ENDPOINT}/${id}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const stories = await response.json();
    return stories;
  } catch (error) {
    console.error('Error fetching stories:', error);
    return null;
  }
};

// UPDATE - Update existing stories
export const updatestories = async (id, storiesData) => {
  try {
    const response = await fetch(`${STORIES_API_ENDPOINT}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...storiesData,
        updatedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error updating stories:', error);
    return null;
  }
};

// DELETE - Delete stories by ID
export const deletestories = async (id) => {
  try {
    const response = await fetch(`${STORIES_API_ENDPOINT}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error('Error deleting stories:', error);
    return false;
  }
};

// SORT - Get stories sorted by field
export const getSortedstories = async (sortBy = 'createdAt', order = 'desc') => {
  try {
    const response = await fetch(`${STORIES_API_ENDPOINT}?_sort=${sortBy}&_order=${order}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const stories = await response.json();
    return stories;
  } catch (error) {
    console.error('Error fetching sorted stories:', error);
    return [];
  }
};

// --- Newsletter API Endpoints ---
const NEWSLETTER_API_ENDPOINT = `${API_BASE_URL}/newsletter`;

// NEWSLETTER - Subscribe to newsletter (Mock Implementation for Day-1 Launch)
export const subscribeToNewsletter = async (email) => {
  try {
    // First, try the real endpoint
    const response = await fetch(`${API_BASE_URL}/api/newsletter-subscribe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    if (response.ok) {
      const result = await response.json();
      return result;
    }

    // If real endpoint fails, fall back to mock
    console.log('Real newsletter endpoint not available, using mock implementation');

    // Mock successful subscription - simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }

    // Store email in localStorage for demo purposes (you can remove this later)
    const subscribers = JSON.parse(localStorage.getItem('newsletter-subscribers') || '[]');

    // Check if already subscribed
    if (subscribers.includes(email)) {
      console.log('Email already exists in subscribers:', email);
      return {
        success: true,
        message: 'You are already subscribed!',
        email: email,
        duplicate: true
      };
    }

    // Add new subscriber
    subscribers.push(email);
    localStorage.setItem('newsletter-subscribers', JSON.stringify(subscribers));

    console.log('Mock newsletter subscription successful for:', email);

    return {
      success: true,
      message: 'Successfully subscribed to newsletter!',
      email: email,
      subscribedAt: new Date().toISOString()
    };

  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    // Return null to trigger error state in frontend
    return null;
  }
};


// --- Raffle API Endpoints ---
const RAFFLE_STATUS_ENDPOINT = `${API_BASE_URL}/api/raffle-status`;
const RAFFLE_ENTRY_ENDPOINT = `${API_BASE_URL}/api/raffle-entry`;

/**
 * Gets the current raffle ticket count for a user.
 * @param {string} userId - The unique ID of the user.
 * @returns {Promise<object | null>} The raffle status object or null on error.
 */
export const getRaffleStatus = async (userId) => {
  try {
    const response = await fetch(`${RAFFLE_STATUS_ENDPOINT}?userId=${userId}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error fetching raffle status:', error);
    return null;
  }
};

/**
 * Submits a new raffle entry for a user, incrementing their ticket count.
 * @param {string} userId - The unique ID of the user.
 * @returns {Promise<object | null>} The updated raffle status object or null on error.
 */
export const submitRaffleEntry = async (userId) => {
  try {
    const response = await fetch(RAFFLE_ENTRY_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error submitting raffle entry:', error);
    return null;
  }
};
