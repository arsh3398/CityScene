interface ViewControlsProps {
  is3D: boolean;
  showBuildings: boolean;
  heightMultiplier: number;
  onViewModeChange: (is3D: boolean) => void;
  onShowBuildingsChange: (show: boolean) => void;
  onHeightMultiplierChange: (multiplier: number) => void;
}

export function ViewControls({ 
  is3D, 
  showBuildings, 
  heightMultiplier, 
  onViewModeChange, 
  onShowBuildingsChange, 
  onHeightMultiplierChange 
}: ViewControlsProps) {
  return (
    <div className="absolute top-20 left-4 z-40">
      <div className="floating-panel rounded-lg p-4 space-y-4">
        {/* View Mode Toggle */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">View Mode</h3>
          <div className="flex items-center space-x-3">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input 
                type="radio" 
                name="viewMode" 
                value="2d" 
                className="sr-only" 
                checked={!is3D}
                onChange={() => onViewModeChange(false)}
                data-testid="toggle-2d"
              />
              <div className={`w-4 h-4 rounded-full border-2 ${!is3D ? 'border-primary bg-primary' : 'border-muted-foreground'}`}></div>
              <span className={`text-sm ${!is3D ? 'text-foreground' : 'text-muted-foreground'}`}>2D</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input 
                type="radio" 
                name="viewMode" 
                value="3d" 
                className="sr-only"
                checked={is3D}
                onChange={() => onViewModeChange(true)}
                data-testid="toggle-3d"
              />
              <div className={`w-4 h-4 rounded-full border-2 ${is3D ? 'border-primary bg-primary' : 'border-muted-foreground'}`}></div>
              <span className={`text-sm ${is3D ? 'text-foreground' : 'text-muted-foreground'}`}>3D</span>
            </label>
          </div>
        </div>
        
        {/* Extrusion Controls */}
        <div className="space-y-3 border-t border-border pt-3">
          <h3 className="text-sm font-medium text-foreground">Building Heights</h3>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input 
              type="checkbox" 
              className="toggle-switch w-4 h-4 rounded bg-muted border-border text-primary focus:ring-primary" 
              checked={showBuildings}
              onChange={(e) => onShowBuildingsChange(e.target.checked)}
              data-testid="toggle-buildings"
            />
            <span className="text-sm text-foreground">Show 3D Buildings</span>
          </label>
          {showBuildings && is3D && (
            <div className="space-y-2">
              <label className="text-xs text-muted-foreground">Height Multiplier: {heightMultiplier}x</label>
              <input 
                type="range" 
                min="0.5" 
                max="3" 
                step="0.1" 
                value={heightMultiplier}
                onChange={(e) => onHeightMultiplierChange(parseFloat(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                data-testid="height-multiplier-slider"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
