import { useQuery } from '@tanstack/react-query';
import type { Building } from '@shared/schema';

interface StatusBarProps {
  view: __esri.SceneView | __esri.MapView | null;
}

export function StatusBar({ view }: StatusBarProps) {
  const { data: buildings } = useQuery<Building[]>({
    queryKey: ['/api/buildings'],
  });

  // TODO: Add real-time coordinate and scale tracking
  const coordinates = "40.7831° N, 73.9712° W";
  const scale = "Scale 1:50,000";

  return (
    <div className="absolute bottom-0 left-0 right-0 z-40 p-4">
      <div className="floating-panel rounded-lg p-3 flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-muted-foreground" data-testid="connection-status">Connected</span>
          </div>
          <div className="text-muted-foreground" data-testid="coordinates">
            {coordinates}
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-muted-foreground" data-testid="scale">
            {scale}
          </span>
          <span className="text-muted-foreground" data-testid="building-count">
            {buildings?.length || 0} buildings loaded
          </span>
        </div>
      </div>
    </div>
  );
}
