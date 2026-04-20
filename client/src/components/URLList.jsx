import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Copy, ExternalLink, Trash2, BarChart3, Check } from 'lucide-react';

export function URLList({ urls, onDelete, onGetStats }) {
  const [copiedUrl, setCopiedUrl] = useState(null);
  const [statsLoading, setStatsLoading] = useState({});

  const copyToClipboard = async (shortUrl) => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopiedUrl(shortUrl);
      setTimeout(() => setCopiedUrl(null), 2000);
    } catch (err) {
      console.error('Failed to copy URL:', err);
    }
  };

  const handleGetStats = async (shortCode) => {
    setStatsLoading(prev => ({ ...prev, [shortCode]: true }));
    await onGetStats(shortCode);
    setStatsLoading(prev => ({ ...prev, [shortCode]: false }));
  };

  const formatUrl = (url) => {
    if (url.length > 50) {
      return url.substring(0, 47) + '...';
    }
    return url;
  };

  if (urls.length === 0) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">
            No URLs shortened yet. Create your first short URL above!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-3">
      <h2 className="text-xl font-semibold text-center mb-4">Your Short URLs</h2>
      
      {urls.map((url) => (
        <Card key={url.shortCode} className="p-4">
          <div className="space-y-3">
            {/* Original URL */}
            <div>
              <p className="text-sm text-muted-foreground mb-1">Original URL:</p>
              <p className="text-sm break-all">{formatUrl(url.originalUrl)}</p>
            </div>
            
            {/* Short URL */}
            <div>
              <p className="text-sm text-muted-foreground mb-1">Short URL:</p>
              <div className="flex items-center gap-2">
                <code className="text-sm bg-muted px-2 py-1 rounded flex-1">
                  {url.shortUrl || `https://short.ly/${url.shortCode}`}
                </code>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(url.shortUrl || `https://short.ly/${url.shortCode}`)}
                  className="flex items-center gap-1"
                >
                  {copiedUrl === (url.shortUrl || `https://short.ly/${url.shortCode}`) ? (
                    <>
                      <Check className="h-3 w-3" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            </div>
            
            {/* Stats and Actions */}
            <div className="flex items-center justify-between pt-2 border-t">
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  Clicks: <span className="font-medium">{url.clickCount || 0}</span>
                </span>
                {url.createdAt && (
                  <span className="text-sm text-muted-foreground">
                    Created: {new Date(url.createdAt).toLocaleDateString()}
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleGetStats(url.shortCode)}
                  disabled={statsLoading[url.shortCode]}
                  className="flex items-center gap-1"
                >
                  <BarChart3 className="h-3 w-3" />
                  {statsLoading[url.shortCode] ? 'Loading...' : 'Refresh'}
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                >
                  <a 
                    href={url.originalUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Visit
                  </a>
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDelete(url.shortCode)}
                  className="flex items-center gap-1 text-red-500 hover:text-red-600"
                >
                  <Trash2 className="h-3 w-3" />
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}