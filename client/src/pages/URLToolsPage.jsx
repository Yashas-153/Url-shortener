import { useState } from 'react';
import { URLStats } from '../components/URLStats';
import { DeleteURL } from '../components/DeleteURL';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { BarChart3, Trash2, ArrowLeft } from 'lucide-react';

export function URLToolsPage() {
  const [activeView, setActiveView] = useState('menu');

  const handleDeleteSuccess = (shortCode, result) => {
    console.log(`Successfully deleted: ${shortCode}`, result);
    // You could add a toast notification here
  };

  const renderMenu = () => (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl">URL Management Tools</CardTitle>
        <p className="text-muted-foreground">
          Manage your short URLs with these handy tools
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={() => setActiveView('stats')}
          className="w-full h-16 text-lg flex items-center justify-center gap-3"
          variant="outline"
        >
          <BarChart3 className="h-6 w-6 text-blue-500" />
          <div className="text-left">
            <div className="font-semibold">View URL Statistics</div>
            <div className="text-sm text-muted-foreground">Get click counts and analytics</div>
          </div>
        </Button>

        <Button
          onClick={() => setActiveView('delete')}
          className="w-full h-16 text-lg flex items-center justify-center gap-3"
          variant="outline"
        >
          <Trash2 className="h-6 w-6 text-red-500" />
          <div className="text-left">
            <div className="font-semibold">Delete Short URL</div>
            <div className="text-sm text-muted-foreground">Permanently remove URLs</div>
          </div>
        </Button>
      </CardContent>
    </Card>
  );

  const renderBackButton = () => (
    <div className="w-full max-w-2xl mx-auto mb-6">
      <Button
        onClick={() => setActiveView('menu')}
        variant="ghost"
        className="flex items-center gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Menu
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {activeView === 'menu' && renderMenu()}
        
        {activeView === 'stats' && (
          <>
            {renderBackButton()}
            <URLStats />
          </>
        )}
        
        {activeView === 'delete' && (
          <>
            {renderBackButton()}
            <DeleteURL onDeleteSuccess={handleDeleteSuccess} />
          </>
        )}
      </div>
    </div>
  );
}