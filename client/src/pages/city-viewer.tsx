import { useState } from 'react';
import { SceneView } from '@/components/map/scene-view';
import { ViewControls } from '@/components/map/view-controls';
import { MapTools } from '@/components/map/map-tools';
import { StatusBar } from '@/components/map/status-bar';
import { BuildingPopup } from '@/components/map/building-popup';
import type { Building } from '@shared/schema';

export default function CityViewer() {
  const [is3D, setIs3D] = useState(false);
  const [showBuildings, setShowBuildings] = useState(true);
  const [heightMultiplier, setHeightMultiplier] = useState(1.0);
  const [view, setView] = useState<__esri.SceneView | __esri.MapView | null>(null);
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [showPopup, setShowPopup] = useState(false);

  const handleBuildingSelect = (building: Building) => {
    setSelectedBuilding(building);
    setShowPopup(true);
  };

  const handleZoomToBuilding = () => {
    if (view && selectedBuilding) {
      view.goTo({
        center: [parseFloat(selectedBuilding.longitude), parseFloat(selectedBuilding.latitude)],
        zoom: 18
      });
    }
  };

  return (
    <div className="relative w-full h-screen bg-background">
      {/* App Header */}
      <header className="absolute top-0 left-0 right-0 z-50 p-4">
        <div className="floating-panel rounded-lg p-3 mx-auto max-w-md">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-foreground" data-testid="app-title">
              3D City Viewer
            </h1>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-muted-foreground bg-accent px-2 py-1 rounded-md">
                Portfolio
              </span>
              <span className="text-xs text-muted-foreground bg-primary/20 text-primary px-2 py-1 rounded-md">
                ArcGIS JS 4.x
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Scene View */}
      <SceneView 
        is3D={is3D}
        showBuildings={showBuildings}
        heightMultiplier={heightMultiplier}
        onViewReady={setView}
      />

      {/* View Controls */}
      <ViewControls 
        is3D={is3D}
        showBuildings={showBuildings}
        heightMultiplier={heightMultiplier}
        onViewModeChange={setIs3D}
        onShowBuildingsChange={setShowBuildings}
        onHeightMultiplierChange={setHeightMultiplier}
      />

      {/* Map Tools */}
      <MapTools view={view} />

      {/* Status Bar */}
      <StatusBar view={view} />

      {/* Building Popup */}
      <BuildingPopup 
        building={selectedBuilding}
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
        onZoomTo={handleZoomToBuilding}
      />
    </div>
  );
}
