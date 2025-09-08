import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBuildingSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all buildings
  app.get("/api/buildings", async (req, res) => {
    try {
      const buildings = await storage.getAllBuildings();
      res.json(buildings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch buildings" });
    }
  });

  // Get buildings within bounds
  app.get("/api/buildings/bounds", async (req, res) => {
    try {
      const boundsSchema = z.object({
        minLat: z.string().transform(val => parseFloat(val)),
        maxLat: z.string().transform(val => parseFloat(val)),
        minLng: z.string().transform(val => parseFloat(val)),
        maxLng: z.string().transform(val => parseFloat(val)),
      });

      const { minLat, maxLat, minLng, maxLng } = boundsSchema.parse(req.query);
      const buildings = await storage.getBuildingsInBounds(minLat, maxLat, minLng, maxLng);
      res.json(buildings);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid bounds parameters", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to fetch buildings in bounds" });
      }
    }
  });

  // Get single building
  app.get("/api/buildings/:id", async (req, res) => {
    try {
      const building = await storage.getBuilding(req.params.id);
      if (!building) {
        return res.status(404).json({ message: "Building not found" });
      }
      res.json(building);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch building" });
    }
  });

  // Create new building
  app.post("/api/buildings", async (req, res) => {
    try {
      const buildingData = insertBuildingSchema.parse(req.body);
      const building = await storage.createBuilding(buildingData);
      res.status(201).json(building);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid building data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create building" });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
