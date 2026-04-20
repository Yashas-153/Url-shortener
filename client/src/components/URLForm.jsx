import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Link, Loader2 } from 'lucide-react';

export function URLForm({ onSubmit, isLoading }) {
  const [url, setUrl] = useState('');
  const [isValidUrl, setIsValidUrl] = useState(true);

  const validateUrl = (urlString) => {
    try {
      new URL(urlString);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!url.trim()) {
      setIsValidUrl(false);
      return;
    }

    if (!validateUrl(url)) {
      setIsValidUrl(false);
      return;
    }

    setIsValidUrl(true);
    onSubmit(url);
    setUrl('');
  };

  const handleInputChange = (e) => {
    const newUrl = e.target.value;
    setUrl(newUrl);
    
    if (!isValidUrl && newUrl.trim()) {
      setIsValidUrl(validateUrl(newUrl));
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-3xl">
          <Link className="h-8 w-8 text-blue-500" />
          URL Shortener
        </CardTitle>
        <CardDescription>
          Transform your long URLs into short, shareable links
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url">Enter URL to shorten</Label>
            <Input
              id="url"
              type="url"
              placeholder="https://example.com/very-long-url"
              value={url}
              onChange={handleInputChange}
              className={!isValidUrl ? "border-red-500 focus-visible:ring-red-500" : ""}
              disabled={isLoading}
            />
            {!isValidUrl && (
              <p className="text-sm text-red-500">
                Please enter a valid URL (including http:// or https://)
              </p>
            )}
          </div>
          
          <Button 
            type="submit" 
            className="w-full"
            disabled={isLoading || !url.trim()}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Shortening...
              </>
            ) : (
              'Shorten URL'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}