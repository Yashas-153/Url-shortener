const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/urls'; // Adjust this to your server URL

export class URLService {
    static async createShortUrl(originalUrl) {
        try {
            const response = await fetch(`${API_BASE_URL}/new-url`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ originalUrl }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            
            // Backend now returns the expected format
            if (result.success) {
                return result;
            } else {
                return { success: false, error: result.error || 'Unknown error' };
            }
        } 
        catch (error) {
            console.error('Error creating short URL:', error);
            return { success: false, error: error.message };
        }
    }

    static async getClickCount(shortCode) {
        try {
            const response = await fetch(`${API_BASE_URL}/get-click-count/${shortCode}`);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            
            // Backend now returns the expected format
            if (result.success) {
                return result;
            } else {
                return { success: false, error: result.error || 'Unknown error' };
            }
        } catch (error) {
            console.error('Error getting click count:', error);
            return { success: false, error: error.message };
        }
    }

    static async deleteShortUrl(shortCode) {
        try {
            const response = await fetch(`${API_BASE_URL}/${shortCode}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            
            // Backend now returns the expected format
            if (result.success) {
                return result;
            } else {
                return { success: false, error: result.error || 'Unknown error' };
            }
        } catch (error) {
            console.error('Error deleting short URL:', error);
            return { success: false, error: error.message };
        }
    }
}