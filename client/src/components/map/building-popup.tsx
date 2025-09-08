import { X } from 'lucide-react';
import type { Building } from '@shared/schema';

interface BuildingPopupProps {
  building: Building | null;
  isOpen: boolean;
  onClose: () => void;
  onZoomTo?: () => void;
}

export function BuildingPopup({ building, isOpen, onClose, onZoomTo }: BuildingPopupProps) {
  if (!isOpen || !building) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      data-testid="building-popup"
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="building-popup rounded-lg p-6 max-w-sm w-full relative">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground" data-testid="building-name">
            {building.name}
          </h3>
          <button 
            className="text-muted-foreground hover:text-foreground transition-colors" 
            onClick={onClose}
            data-testid="close-popup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="space-y-4">
          {/* Building Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-secondary/50 rounded-md p-3">
              <div className="text-primary text-2xl font-bold" data-testid="building-height">
                {parseFloat(building.height).toFixed(1)}m
              </div>
              <div className="text-muted-foreground text-sm">Height</div>
            </div>
            <div className="bg-secondary/50 rounded-md p-3">
              <div className="text-primary text-2xl font-bold" data-testid="building-floors">
                {building.floors}
              </div>
              <div className="text-muted-foreground text-sm">Floors</div>
            </div>
          </div>
          
          {/* Building Details */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Use Type</span>
              <span className="text-foreground font-medium" data-testid="building-use">
                {building.useType}
              </span>
            </div>
            {building.yearBuilt && (
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Year Built</span>
                <span className="text-foreground font-medium" data-testid="building-year">
                  {building.yearBuilt}
                </span>
              </div>
            )}
            {building.floorArea && (
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Floor Area</span>
                <span className="text-foreground font-medium" data-testid="building-area">
                  {parseFloat(building.floorArea).toLocaleString()} m²
                </span>
              </div>
            )}
            {building.address && (
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Address</span>
                <span className="text-foreground font-medium text-right text-sm" data-testid="building-address">
                  {building.address}
                </span>
              </div>
            )}
          </div>
          
          {/* Action Buttons */}
          <div className="flex space-x-2 pt-2">
            {onZoomTo && (
              <button 
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground py-2 px-4 rounded-md text-sm font-medium transition-colors"
                onClick={onZoomTo}
                data-testid="zoom-to-building"
              >
                Zoom To
              </button>
            )}
            <button 
              className="flex-1 bg-secondary hover:bg-secondary/80 text-secondary-foreground py-2 px-4 rounded-md text-sm font-medium transition-colors"
              onClick={onClose}
              data-testid="close-details"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
