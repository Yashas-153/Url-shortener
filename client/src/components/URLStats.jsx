import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { BarChart3, Loader2, ExternalLink, Calendar, MousePointerClick, AlertCircle } from 'lucide-react';
import { URLService } from '../services/urlService';

export function URLStats({ initialShortCode = '' }) {
  const [shortCode, setShortCode] = useState(initialShortCode);
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGetStats = async (e) => {
    e.preventDefault();
    
    if (!shortCode.trim()) {
      setError('Please enter a short code');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    const result = await URLService.getClickCount(shortCode);
    
    if (result.success) {
      setStats({
        shortCode,
        clickCount: result.data.clickCount,
        lastChecked: new Date()
      });
    } else {
      setError(result.error);
      setStats(null);
    }
    
    setIsLoading(false);
  };

  const handleRefreshStats = async () => {
    if (!stats) return;
    
    setIsLoading(true);
    const result = await URLService.getClickCount(stats.shortCode);
    
    if (result.success) {
      setStats(prev => ({
        ...prev,
        clickCount: result.data.clickCount,
        lastChecked: new Date()
      }));
    } else {
      setError(result.error);
    }
    
    setIsLoading(false);
  };

  const clearError = () => setError(null);

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <BarChart3 className="h-6 w-6 text-blue-500" />
          URL Statistics
        </CardTitle>
        <CardDescription>
          Get detailed statistics for any short URL
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Input Form */}
        <form onSubmit={handleGetStats} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="shortCode">Short Code</Label>
            <div className="flex gap-2">
              <Input
                id="shortCode"
                type="text"
                placeholder="abc123"
                value={shortCode}
                onChange={(e) => setShortCode(e.target.value)}
                disabled={isLoading}
                className="flex-1"
              />
              <Button 
                type="submit" 
                disabled={isLoading || !shortCode.trim()}
                className="min-w-[100px]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>
                    <BarChart3 className="mr-2 h-4 w-4" />
                    Get Stats
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-red-800">
                Error fetching statistics
              </h3>
              <p className="mt-1 text-sm text-red-700">{error}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearError}
              className="flex-shrink-0 h-6 w-6 p-0 text-red-500 hover:text-red-700"
            >
              ×
            </Button>
          </div>
        )}

        {/* Stats Display */}
        {stats && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Statistics for: {stats.shortCode}</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefreshStats}
                disabled={isLoading}
                className="flex items-center gap-1"
              >
                <BarChart3 className="h-3 w-3" />
                {isLoading ? 'Refreshing...' : 'Refresh'}
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-4 text-center">
                <div className="flex items-center justify-center mb-2">
                  <MousePointerClick className="h-8 w-8 text-blue-500" />
                </div>
                <h4 className="text-2xl font-bold text-blue-600">{stats.clickCount}</h4>
                <p className="text-sm text-muted-foreground">Total Clicks</p>
              </Card>

              <Card className="p-4 text-center">
                <div className="flex items-center justify-center mb-2">
                  <Calendar className="h-8 w-8 text-green-500" />
                </div>
                <h4 className="text-sm font-medium text-green-600">Last Checked</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {stats.lastChecked.toLocaleString()}
                </p>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center justify-center gap-2 pt-4 border-t">
              <Button
                variant="outline"
                size="sm"
                asChild
              >
                <a 
                  href={`http://localhost:8000/${stats.shortCode}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1"
                >
                  <ExternalLink className="h-3 w-3" />
                  Visit Short URL
                </a>
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}