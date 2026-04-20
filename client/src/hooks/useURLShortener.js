import { useState, useCallback } from 'react';
import { URLService } from '../services/urlService';

export const useURLShortener = () => {
    const [shortUrls, setShortUrls] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const createShortUrl = useCallback(async (originalUrl) => {
        setIsLoading(true);
        setError(null);

        const result = await URLService.createShortUrl(originalUrl);

        if (result.success) {
            // Extract shortCode from shortUrl for proper state management
            const shortUrl = result.data.shortUrl;
            const shortCode = shortUrl.split('/').pop();
            
            const newUrl = {
                originalUrl,
                shortUrl,
                shortCode,
                clickCount: 0,
                createdAt: new Date(),
            };
            setShortUrls(prev => [newUrl, ...prev]);
        } 
        else {
            setError(result.error);
        }

        setIsLoading(false);
        return result;
    }, []);

    const getClickCount = useCallback(async (shortCode) => {
        const result = await URLService.getClickCount(shortCode);

        if (result.success) {
            setShortUrls(prev =>
                prev.map(url =>
                    url.shortCode === shortCode
                        ? { ...url, clickCount: result.data.clickCount }
                        : url
                )
            );
        }

        return result;
    }, []);

    const deleteShortUrl = useCallback(async (shortCode) => {
        const result = await URLService.deleteShortUrl(shortCode);

        if (result.success) {
            setShortUrls(prev => prev.filter(url => url.shortCode !== shortCode));
        }

        return result;
    }, []);

    const clearError = useCallback(() => {
        setError(null);
    }, []);

    return {
        shortUrls,
        isLoading,
        error,
        createShortUrl,
        getClickCount,
        deleteShortUrl,
        clearError,
    };
};