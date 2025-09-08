import { useRef, useEffect } from 'react';
import { useArcGIS } from '@/hooks/use-arcgis';

interface SceneViewProps {
  is3D: boolean;
  showBuildings: boolean;
  heightMultiplier: number;
  onViewReady?: (view: __esri.SceneView | __esri.MapView) => void;
}

export function SceneView({ is3D, showBuildings, heightMultiplier, onViewReady }: SceneViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { view, isLoading, error } = useArcGIS({ 
    containerRef, 
    is3D, 
    showBuildings, 
    heightMultiplier 
  });

  useEffect(() => {
    if (view && onViewReady) {
      onViewReady(view);
    }
  }, [view, onViewReady]);

  if (error) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-background">
        <div className="floating-panel rounded-lg p-6 text-center max-w-md mx-4">
          <div className="w-12 h-12 bg-destructive/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Failed to Load Map</h3>
          <p className="text-muted-foreground text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen">
      <div 
        ref={containerRef} 
        className="w-full h-full map-container"
        data-testid="map-container"
      />
      
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-background/80 backdrop-blur-sm">
          <div className="floating-panel rounded-lg p-6 text-center">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-foreground font-medium">Loading 3D City Data...</p>
            <p className="text-muted-foreground text-sm mt-1">Initializing {is3D ? 'SceneView' : 'MapView'}</p>
          </div>
        </div>
      )}

      {/* Navigation Compass (only in 3D) */}
      {is3D && !isLoading && (
        <div className="absolute bottom-20 right-4 z-30">
          <div className="floating-panel rounded-full p-3" data-testid="navigation-compass">
            <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L4.5 20.29L12 17L19.5 20.29L12 2Z"/>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
