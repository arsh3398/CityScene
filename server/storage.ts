import { type User, type InsertUser, type Building, type InsertBuilding } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Building operations
  getAllBuildings(): Promise<Building[]>;
  getBuilding(id: string): Promise<Building | undefined>;
  createBuilding(building: InsertBuilding): Promise<Building>;
  getBuildingsInBounds(minLat: number, maxLat: number, minLng: number, maxLng: number): Promise<Building[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private buildings: Map<string, Building>;

  constructor() {
    this.users = new Map();
    this.buildings = new Map();
    this.initializeSampleBuildings();
  }

  private initializeSampleBuildings() {
    // Manhattan sample buildings with realistic coordinates
    const sampleBuildings: Omit<Building, 'id' | 'createdAt'>[] = [
      {
        name: "One World Trade Center",
        height: "541.3",
        floors: 104,
        useType: "Commercial Office",
        yearBuilt: 2014,
        floorArea: "325000",
        latitude: "40.713056",
        longitude: "-74.013611",
        geometry: JSON.stringify({
          type: "Polygon",
          coordinates: [[
            [-74.013911, 40.712856],
            [-74.013311, 40.712856],
            [-74.013311, 40.713256],
            [-74.013911, 40.713256],
            [-74.013911, 40.712856]
          ]]
        }),
        address: "285 Fulton St, New York, NY 10007" as string
      },
      {
        name: "Empire State Building",
        height: "443.2",
        floors: 102,
        useType: "Commercial Office",
        yearBuilt: 1931,
        floorArea: "257000",
        latitude: "40.748817",
        longitude: "-73.985428",
        geometry: JSON.stringify({
          type: "Polygon",
          coordinates: [[
            [-73.985728, 40.748617],
            [-73.985128, 40.748617],
            [-73.985128, 40.749017],
            [-73.985728, 40.749017],
            [-73.985728, 40.748617]
          ]]
        }),
        address: "20 W 34th St, New York, NY 10001" as string
      },
      {
        name: "432 Park Avenue",
        height: "425.5",
        floors: 85,
        useType: "Residential",
        yearBuilt: 2015,
        floorArea: "120000",
        latitude: "40.761625",
        longitude: "-73.971979",
        geometry: JSON.stringify({
          type: "Polygon",
          coordinates: [[
            [-73.972279, 40.761425],
            [-73.971679, 40.761425],
            [-73.971679, 40.761825],
            [-73.972279, 40.761825],
            [-73.972279, 40.761425]
          ]]
        }),
        address: "432 Park Ave, New York, NY 10022" as string
      },
      {
        name: "30 Hudson Yards",
        height: "387.0",
        floors: 73,
        useType: "Commercial Office",
        yearBuilt: 2019,
        floorArea: "280000",
        latitude: "40.753889",
        longitude: "-74.001944",
        geometry: JSON.stringify({
          type: "Polygon",
          coordinates: [[
            [-74.002244, 40.753689],
            [-74.001644, 40.753689],
            [-74.001644, 40.754089],
            [-74.002244, 40.754089],
            [-74.002244, 40.753689]
          ]]
        }),
        address: "500 W 33rd St, New York, NY 10001" as string
      },
      {
        name: "3 World Trade Center",
        height: "329.0",
        floors: 80,
        useType: "Commercial Office",
        yearBuilt: 2018,
        floorArea: "240000",
        latitude: "40.711389",
        longitude: "-74.012222",
        geometry: JSON.stringify({
          type: "Polygon",
          coordinates: [[
            [-74.012522, 40.711189],
            [-74.011922, 40.711189],
            [-74.011922, 40.711589],
            [-74.012522, 40.711589],
            [-74.012522, 40.711189]
          ]]
        }),
        address: "175 Greenwich St, New York, NY 10007" as string
      }
    ];

    sampleBuildings.forEach(building => {
      const id = randomUUID();
      this.buildings.set(id, {
        ...building,
        id,
        createdAt: new Date(),
        yearBuilt: building.yearBuilt || null,
        floorArea: building.floorArea || null,
        address: building.address || null
      });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllBuildings(): Promise<Building[]> {
    return Array.from(this.buildings.values());
  }

  async getBuilding(id: string): Promise<Building | undefined> {
    return this.buildings.get(id);
  }

  async createBuilding(insertBuilding: InsertBuilding): Promise<Building> {
    const id = randomUUID();
    const building: Building = { 
      ...insertBuilding, 
      id,
      createdAt: new Date()
    };
    this.buildings.set(id, building);
    return building;
  }

  async getBuildingsInBounds(
    minLat: number, 
    maxLat: number, 
    minLng: number, 
    maxLng: number
  ): Promise<Building[]> {
    return Array.from(this.buildings.values()).filter(building => {
      const lat = parseFloat(building.latitude);
      const lng = parseFloat(building.longitude);
      return lat >= minLat && lat <= maxLat && lng >= minLng && lng <= maxLng;
    });
  }
}

export const storage = new MemStorage();
