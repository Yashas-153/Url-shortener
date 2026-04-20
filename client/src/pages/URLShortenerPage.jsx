import { useState } from 'react';
import { useURLShortener } from '../hooks/useURLShortener';
import { URLForm } from '../components/URLForm';
import { URLList } from '../components/URLList';
import { URLStats } from '../components/URLStats';
import { DeleteURL } from '../components/DeleteURL';
import { ErrorAlert } from '../components/ErrorAlert';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Link2, BarChart3, Trash2, Home } from 'lucide-react';

export function URLShortenerPage() {
  const [activeTab, setActiveTab] = useState('create');
  const {
    shortUrls,
    isLoading,
    error,
    createShortUrl,
    getClickCount,
    deleteShortUrl,
    clearError,
  } = useURLShortener();

  const handleCreateShortUrl = async (originalUrl) => {
    const result = await createShortUrl(originalUrl);
    if (result.success) {
      console.log('Short URL created successfully');
    }
  };

  const handleGetStats = async (shortCode) => {
    const result = await getClickCount(shortCode);
    if (!result.success) {
      console.error('Failed to get click count:', result.error);
    }
  };

  const handleDeleteUrl = async (shortCode) => {
    if (window.confirm('Are you sure you want to delete this short URL?')) {
      const result = await deleteShortUrl(shortCode);
      if (!result.success) {
        console.error('Failed to delete URL:', result.error);
      }
    }
  };

  const handleDeleteSuccess = (shortCode, result) => {
    console.log(`Successfully deleted: ${shortCode}`, result);
    // Refresh the URL list or remove the deleted URL
    handleGetStats(shortCode); // This will trigger a refresh
  };

  const tabs = [
    { id: 'create', label: 'Create & Manage', icon: Home },
    { id: 'stats', label: 'View Statistics', icon: BarChart3 },
    { id: 'delete', label: 'Delete URLs', icon: Trash2 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Navigation Tabs */}
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Link2 className="h-6 w-6 text-blue-500" />
                URL Shortener
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <Button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      variant={activeTab === tab.id ? 'default' : 'outline'}
                      className="flex-1 flex items-center gap-2"
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Error Alert */}
          <ErrorAlert error={error} onClose={clearError} />
          
          {/* Tab Content */}
          {activeTab === 'create' && (
            <>
              <URLForm onSubmit={handleCreateShortUrl} isLoading={isLoading} />
              <URLList
                urls={shortUrls}
                onDelete={handleDeleteUrl}
                onGetStats={handleGetStats}
              />
            </>
          )}

          {activeTab === 'stats' && (
            <URLStats />
          )}

          {activeTab === 'delete' && (
            <DeleteURL onDeleteSuccess={handleDeleteSuccess} />
          )}
        </div>
      </div>
    </div>
  );
}