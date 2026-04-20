import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Trash2, Loader2, AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';
import { URLService } from '../services/urlService';

export function DeleteURL({ initialShortCode = '', onDeleteSuccess }) {
  const [shortCode, setShortCode] = useState(initialShortCode);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleInitialSubmit = (e) => {
    e.preventDefault();
    
    if (!shortCode.trim()) {
      setError('Please enter a short code');
      return;
    }

    setError(null);
    setShowConfirmation(true);
  };

  const handleConfirmDelete = async () => {
    setIsLoading(true);
    setError(null);
    
    const result = await URLService.deleteShortUrl(shortCode);
    
    if (result.success) {
      setSuccess(true);
      setShowConfirmation(false);
      
      // Call success callback if provided
      if (onDeleteSuccess) {
        onDeleteSuccess(shortCode, result);
      }
      
      // Reset form after success
      setTimeout(() => {
        setSuccess(false);
        setShortCode('');
      }, 3000);
    } else {
      setError(result.error);
      setShowConfirmation(false);
    }
    
    setIsLoading(false);
  };

  const handleCancelDelete = () => {
    setShowConfirmation(false);
    setError(null);
  };

  const clearMessages = () => {
    setError(null);
    setSuccess(false);
  };

  const resetForm = () => {
    setShortCode('');
    setShowConfirmation(false);
    setError(null);
    setSuccess(false);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <Trash2 className="h-6 w-6 text-red-500" />
          Delete Short URL
        </CardTitle>
        <CardDescription>
          Permanently delete a short URL from the system
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Success Message */}
        {success && (
          <div className="bg-green-50 border border-green-200 rounded-md p-4 flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-green-800">
                URL Deleted Successfully
              </h3>
              <p className="mt-1 text-sm text-green-700">
                The short URL "{shortCode}" has been permanently deleted.
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearMessages}
              className="flex-shrink-0 h-6 w-6 p-0 text-green-500 hover:text-green-700"
            >
              ×
            </Button>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-red-800">
                Error deleting URL
              </h3>
              <p className="mt-1 text-sm text-red-700">{error}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearMessages}
              className="flex-shrink-0 h-6 w-6 p-0 text-red-500 hover:text-red-700"
            >
              ×
            </Button>
          </div>
        )}

        {/* Confirmation Dialog */}
        {showConfirmation && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-yellow-800">
                  Confirm Deletion
                </h3>
                <p className="mt-1 text-sm text-yellow-700">
                  Are you sure you want to delete the short URL "{shortCode}"? This action cannot be undone.
                </p>
                <div className="mt-4 flex gap-2">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleConfirmDelete}
                    disabled={isLoading}
                    className="flex items-center gap-1"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-3 w-3 animate-spin" />
                        Deleting...
                      </>
                    ) : (
                      <>
                        <Trash2 className="h-3 w-3" />
                        Yes, Delete
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCancelDelete}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Input Form */}
        {!showConfirmation && (
          <form onSubmit={handleInitialSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="deleteShortCode">Short Code to Delete</Label>
              <div className="flex gap-2">
                <Input
                  id="deleteShortCode"
                  type="text"
                  placeholder="abc123"
                  value={shortCode}
                  onChange={(e) => setShortCode(e.target.value)}
                  disabled={isLoading}
                  className="flex-1"
                />
                <Button 
                  type="submit" 
                  variant="destructive"
                  disabled={isLoading || !shortCode.trim()}
                  className="min-w-[120px] flex items-center gap-1"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete URL
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Enter the short code (e.g., "abc123" from "http://localhost:8000/abc123")
              </p>
            </div>
          </form>
        )}

        {/* Reset Button */}
        {(success || error) && (
          <div className="flex justify-center pt-4 border-t">
            <Button
              variant="outline"
              onClick={resetForm}
              className="flex items-center gap-1"
            >
              Delete Another URL
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}