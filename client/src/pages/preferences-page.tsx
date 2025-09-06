import React, { useEffect, useState, Suspense, lazy } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { LoadingIndicator } from '@/components/ui/loading-indicator';

// Lazy load the AIUserPreferences component
const AIUserPreferences = lazy(() => import('@/components/ai-user-preferences'));

const PreferencesPage: React.FC = () => {
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(true);
  const [hasPreferences, setHasPreferences] = useState(false);

  // 🔹 Check if user already has preferences
  useEffect(() => {
    const checkPreferences = async () => {
      try {
        const res = await fetch("/api/user/preferences");
        if (res.ok) {
          const data = await res.json();
          if (data && Object.keys(data).length > 0) {
            setHasPreferences(true);
            // redirect straight to trip planning if preferences exist
            setLocation("/trip-planning");
          }
        }
      } catch (err) {
        console.error("Error checking preferences:", err);
      } finally {
        setLoading(false);
      }
    };

    checkPreferences();
  }, [setLocation]);

  const handleGoBack = () => {
    setLocation('/');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingIndicator />
        <span className="ml-2">Checking preferences...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={handleGoBack}
              className="shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Travel Preferences</h1>
              <p className="text-muted-foreground">
                Customize your travel experience with AI-powered recommendations
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Suspense fallback={
          <div className="flex items-center justify-center p-8">
            <LoadingIndicator />
            <span className="ml-2">Loading preferences...</span>
          </div>
        }>
          <AIUserPreferences />
        </Suspense>
      </div>
    </div>
  );
};

export default PreferencesPage;
