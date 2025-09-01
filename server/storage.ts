import { 
  type User, 
  type InsertUser,
  type EmailSubscription,
  type InsertEmailSubscription,
  type PhysicalBookRequest,
  type InsertPhysicalBookRequest
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createEmailSubscription(subscription: InsertEmailSubscription): Promise<EmailSubscription>;
  createPhysicalBookRequest(request: InsertPhysicalBookRequest): Promise<PhysicalBookRequest>;
  getEmailSubscriptions(): Promise<EmailSubscription[]>;
  getPhysicalBookRequests(): Promise<PhysicalBookRequest[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private emailSubscriptions: Map<string, EmailSubscription>;
  private physicalBookRequests: Map<string, PhysicalBookRequest>;

  constructor() {
    this.users = new Map();
    this.emailSubscriptions = new Map();
    this.physicalBookRequests = new Map();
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

  async createEmailSubscription(insertSubscription: InsertEmailSubscription): Promise<EmailSubscription> {
    const id = randomUUID();
    const subscription: EmailSubscription = { 
      ...insertSubscription, 
      id,
      createdAt: new Date()
    };
    this.emailSubscriptions.set(id, subscription);
    return subscription;
  }

  async createPhysicalBookRequest(insertRequest: InsertPhysicalBookRequest): Promise<PhysicalBookRequest> {
    const id = randomUUID();
    const request: PhysicalBookRequest = { 
      ...insertRequest, 
      id,
      createdAt: new Date(),
      phone: insertRequest.phone || null
    };
    this.physicalBookRequests.set(id, request);
    return request;
  }

  async getEmailSubscriptions(): Promise<EmailSubscription[]> {
    return Array.from(this.emailSubscriptions.values());
  }

  async getPhysicalBookRequests(): Promise<PhysicalBookRequest[]> {
    return Array.from(this.physicalBookRequests.values());
  }
}

export const storage = new MemStorage();
