import { useEffect, useRef, useState } from 'react';
import { loadArcGISModules, type ArcGISModules, createBuildingSymbol, createBuildingPopupTemplate } from '@/lib/arcgis';
import { useQuery } from '@tanstack/react-query';
import type { Building } from '@shared/schema';

export interface UseArcGISProps {
  containerRef: React.RefObject<HTMLDivElement>;
  is3D: boolean;
  showBuildings: boolean;
  heightMultiplier: number;
}

export function useArcGIS({ containerRef, is3D, showBuildings, heightMultiplier }: UseArcGISProps) {
  const [modules, setModules] = useState<ArcGISModules | null>(null);
  const [view, setView] = useState<__esri.SceneView | __esri.MapView | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const buildingLayerRef = useRef<__esri.GraphicsLayer | null>(null);

  const { data: buildings } = useQuery<Building[]>({
    queryKey: ['/api/buildings'],
  });

  // Load ArcGIS modules
  useEffect(() => {
    async function loadModules() {
      try {
        setIsLoading(true);
        const loadedModules = await loadArcGISModules();
        setModules(loadedModules);
        setError(null);
      } catch (err) {
        console.error('Failed to load ArcGIS modules:', err);
        setError('Failed to load ArcGIS modules. Please check your internet connection.');
      } finally {
        setIsLoading(false);
      }
    }

    loadModules();
  }, []);

  // Initialize map and view
  useEffect(() => {
    if (!modules || !containerRef.current || view) return;

    const { Map, SceneView, MapView } = modules;

    const map = new Map({
      basemap: 'dark-gray-vector'
    });

    const viewOptions = {
      container: containerRef.current,
      map: map,
      center: [-74.0, 40.7], // New York City
      zoom: 12
    };

    const newView = is3D 
      ? new SceneView({
          ...viewOptions,
          camera: {
            position: {
              x: -74.0060,
              y: 40.7128,
              z: 2000
            },
            tilt: 45
          }
        })
      : new MapView(viewOptions);

    setView(newView);

    return () => {
      if (newView) {
        newView.destroy();
      }
    };
  }, [modules, containerRef, is3D]);

  // Handle view switching
  useEffect(() => {
    if (!modules || !containerRef.current || !view) return;

    const { Map, SceneView, MapView } = modules;

    // Store current center and zoom
    const currentCenter = view.center;
    const currentZoom = view.zoom;

    // Destroy current view
    view.destroy();

    // Create new view
    const map = new Map({
      basemap: 'dark-gray-vector'
    });

    const viewOptions = {
      container: containerRef.current,
      map: map,
      center: currentCenter,
      zoom: currentZoom
    };

    const newView = is3D 
      ? new SceneView({
          ...viewOptions,
          camera: {
            position: {
              x: currentCenter.longitude,
              y: currentCenter.latitude,
              z: 2000
            },
            tilt: 45
          }
        })
      : new MapView(viewOptions);

    setView(newView);

    return () => {
      if (newView && newView !== view) {
        newView.destroy();
      }
    };
  }, [is3D]);

  // Handle building layer
  useEffect(() => {
    if (!modules || !view || !buildings) return;

    const { GraphicsLayer, Graphic, Polygon } = modules;

    // Remove existing building layer
    if (buildingLayerRef.current && view.map) {
      view.map.remove(buildingLayerRef.current);
    }

    if (!showBuildings) return;

    // Create building layer
    const buildingLayer = new GraphicsLayer({
      title: 'Buildings'
    });

    const buildingGraphics = buildings.map((building: Building) => {
      const geometry = JSON.parse(building.geometry);
      
      const polygon = new Polygon({
        rings: geometry.coordinates,
        spatialReference: { wkid: 4326 }
      });

      const symbol = is3D 
        ? createBuildingSymbol(modules, heightMultiplier)
        : {
            type: 'simple-fill',
            color: [70, 130, 180, 0.6],
            outline: {
              color: [255, 255, 255],
              width: 1
            }
          };

      return new Graphic({
        geometry: polygon,
        symbol: symbol,
        attributes: {
          name: building.name,
          height: parseFloat(building.height),
          floors: building.floors,
          useType: building.useType,
          yearBuilt: building.yearBuilt,
          floorArea: building.floorArea ? parseFloat(building.floorArea) : 0,
          address: building.address
        },
        popupTemplate: createBuildingPopupTemplate(modules)
      });
    });

    buildingLayer.addMany(buildingGraphics);
    if (view.map) {
      view.map.add(buildingLayer);
      buildingLayerRef.current = buildingLayer;
    }

  }, [modules, view, buildings, showBuildings, is3D, heightMultiplier]);

  return {
    view,
    modules,
    isLoading,
    error,
    buildingCount: buildings?.length || 0
  };
}
