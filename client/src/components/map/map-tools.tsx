import { Search, Home, Ruler, Layers } from 'lucide-react';

interface MapToolsProps {
  view: __esri.SceneView | __esri.MapView | null;
}

export function MapTools({ view }: MapToolsProps) {
  const handleSearch = () => {
    // TODO: Implement search functionality
    console.log('Search clicked');
  };

  const handleHome = () => {
    if (view) {
      view.goTo({
        center: [-74.0, 40.7],
        zoom: 12
      });
    }
  };

  const handleMeasure = () => {
    // TODO: Implement measurement tool
    console.log('Measure clicked');
  };

  const handleLayers = () => {
    // TODO: Implement layer list
    console.log('Layers clicked');
  };

  return (
    <div className="absolute top-20 right-4 z-40">
      <div className="floating-panel rounded-lg p-4 space-y-3">
        <h3 className="text-sm font-medium text-foreground">Tools</h3>
        <div className="grid grid-cols-2 gap-2">
          <button 
            className="control-button flex flex-col items-center p-3 bg-secondary hover:bg-secondary/80 rounded-md transition-all duration-200 hover:transform hover:-translate-y-0.5" 
            onClick={handleSearch}
            data-testid="search-tool"
          >
            <Search className="w-5 h-5 text-foreground mb-1" />
            <span className="text-xs text-foreground">Search</span>
          </button>
          <button 
            className="control-button flex flex-col items-center p-3 bg-secondary hover:bg-secondary/80 rounded-md transition-all duration-200 hover:transform hover:-translate-y-0.5" 
            onClick={handleHome}
            data-testid="home-tool"
          >
            <Home className="w-5 h-5 text-foreground mb-1" />
            <span className="text-xs text-foreground">Home</span>
          </button>
          <button 
            className="control-button flex flex-col items-center p-3 bg-secondary hover:bg-secondary/80 rounded-md transition-all duration-200 hover:transform hover:-translate-y-0.5" 
            onClick={handleMeasure}
            data-testid="measure-tool"
          >
            <Ruler className="w-5 h-5 text-foreground mb-1" />
            <span className="text-xs text-foreground">Measure</span>
          </button>
          <button 
            className="control-button flex flex-col items-center p-3 bg-secondary hover:bg-secondary/80 rounded-md transition-all duration-200 hover:transform hover:-translate-y-0.5" 
            onClick={handleLayers}
            data-testid="layers-tool"
          >
            <Layers className="w-5 h-5 text-foreground mb-1" />
            <span className="text-xs text-foreground">Layers</span>
          </button>
        </div>
      </div>
    </div>
  );
}
