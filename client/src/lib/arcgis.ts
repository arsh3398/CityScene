import { loadModules } from 'esri-loader';

export interface ArcGISModules {
  Map: __esri.MapConstructor;
  SceneView: __esri.SceneViewConstructor;
  MapView: __esri.MapViewConstructor;
  FeatureLayer: __esri.FeatureLayerConstructor;
  GraphicsLayer: __esri.GraphicsLayerConstructor;
  Graphic: __esri.GraphicConstructor;
  Polygon: __esri.PolygonConstructor;
  SimpleFillSymbol: __esri.SimpleFillSymbolConstructor;
  ExtrudeSymbol3DLayer: __esri.ExtrudeSymbol3DLayerConstructor;
  PolygonSymbol3D: __esri.PolygonSymbol3DConstructor;
  PopupTemplate: __esri.PopupTemplateConstructor;
  watchUtils: __esri.watchUtils;
}

export async function loadArcGISModules(): Promise<ArcGISModules> {
  const [
    Map,
    SceneView,
    MapView,
    FeatureLayer,
    GraphicsLayer,
    Graphic,
    Polygon,
    SimpleFillSymbol,
    ExtrudeSymbol3DLayer,
    PolygonSymbol3D,
    PopupTemplate,
    watchUtils
  ] = await loadModules([
    'esri/Map',
    'esri/views/SceneView',
    'esri/views/MapView',
    'esri/layers/FeatureLayer',
    'esri/layers/GraphicsLayer',
    'esri/Graphic',
    'esri/geometry/Polygon',
    'esri/symbols/SimpleFillSymbol',
    'esri/symbols/ExtrudeSymbol3DLayer',
    'esri/symbols/PolygonSymbol3D',
    'esri/PopupTemplate',
    'esri/core/watchUtils'
  ]);

  return {
    Map,
    SceneView,
    MapView,
    FeatureLayer,
    GraphicsLayer,
    Graphic,
    Polygon,
    SimpleFillSymbol,
    ExtrudeSymbol3DLayer,
    PolygonSymbol3D,
    PopupTemplate,
    watchUtils
  };
}

export function createBuildingSymbol(modules: ArcGISModules, heightMultiplier: number = 1) {
  const { ExtrudeSymbol3DLayer, PolygonSymbol3D } = modules;

  return new PolygonSymbol3D({
    symbolLayers: [
      new ExtrudeSymbol3DLayer({
        size: {
          field: 'height',
          valueExpression: `$feature.height * ${heightMultiplier}`,
          valueUnit: 'meters'
        },
        material: {
          color: [70, 130, 180, 0.8], // Steel blue with transparency
        },
        edges: {
          type: 'solid',
          color: [50, 50, 50, 1],
          size: 0.5
        }
      })
    ]
  });
}

export function createBuildingPopupTemplate(modules: ArcGISModules) {
  const { PopupTemplate } = modules;

  return new PopupTemplate({
    title: "{name}",
    content: `
      <div class="building-popup-content">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px;">
          <div style="background: rgba(59, 130, 246, 0.1); padding: 12px; border-radius: 8px; text-align: center;">
            <div style="font-size: 24px; font-weight: bold; color: #3b82f6;">{height}m</div>
            <div style="font-size: 12px; color: #6b7280;">Height</div>
          </div>
          <div style="background: rgba(59, 130, 246, 0.1); padding: 12px; border-radius: 8px; text-align: center;">
            <div style="font-size: 24px; font-weight: bold; color: #3b82f6;">{floors}</div>
            <div style="font-size: 12px; color: #6b7280;">Floors</div>
          </div>
        </div>
        
        <div style="space-y: 12px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Use Type</span>
            <span style="font-weight: 500;">{useType}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Year Built</span>
            <span style="font-weight: 500;">{yearBuilt}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Floor Area</span>
            <span style="font-weight: 500;">{floorArea} m²</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Address</span>
            <span style="font-weight: 500;">{address}</span>
          </div>
        </div>
      </div>
    `,
    fieldInfos: [
      {
        fieldName: "height",
        format: {
          digitSeparator: true,
          places: 1
        }
      },
      {
        fieldName: "floorArea",
        format: {
          digitSeparator: true,
          places: 0
        }
      }
    ]
  });
}
