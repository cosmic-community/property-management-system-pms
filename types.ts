// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
  status?: string;
  thumbnail?: string;
}

// User roles
export type UserRole = 'AGENCY_ADMIN' | 'OWNER' | 'TENANT';

// User interface
export interface User extends CosmicObject {
  type: 'users';
  metadata: {
    full_name: string;
    email: string;
    phone?: string;
    role: {
      key: UserRole;
      value: string;
    };
    avatar?: {
      url: string;
      imgix_url: string;
    };
    address?: string;
    id_documents?: Array<{
      url: string;
      imgix_url: string;
    }> | null;
  };
}

// Property status types
export type PropertyStatus = 'AVAILABLE' | 'RENTED' | 'MAINTENANCE' | 'RESERVED';
export type PropertyType = 'APARTMENT' | 'HOUSE' | 'STUDIO' | 'COMMERCIAL';

// Property interface
export interface Property extends CosmicObject {
  type: 'properties';
  metadata: {
    address: string;
    city: string;
    postal_code: string;
    property_type: {
      key: PropertyType;
      value: string;
    };
    surface: number;
    bedrooms?: number;
    bathrooms?: number;
    rent_amount: number;
    deposit_amount: number;
    status: {
      key: PropertyStatus;
      value: string;
    };
    owner: string | User;
    photos?: Array<{
      url: string;
      imgix_url: string;
    }>;
    description?: string;
    amenities?: string[];
  };
}

// Lease interface
export interface Lease extends CosmicObject {
  type: 'leases';
  metadata: {
    property: string | Property;
    tenant: string | User;
    start_date: string;
    end_date: string;
    rent_amount: number;
    deposit_paid: number;
    active: boolean;
    lease_document?: {
      url: string;
      imgix_url: string;
    } | null;
    special_conditions?: string;
  };
}

// Ticket status types
export type TicketStatus = 'OPEN' | 'PENDING_OWNER' | 'ASSIGNED' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

// Ticket interface
export interface Ticket extends CosmicObject {
  type: 'tickets';
  metadata: {
    title: string;
    description: string;
    property: string | Property;
    tenant: string | User;
    status: {
      key: TicketStatus;
      value: string;
    };
    priority: {
      key: TicketPriority;
      value: string;
    };
    photos?: Array<{
      url: string;
      imgix_url: string;
    }>;
    estimated_cost?: number;
    assigned_to?: string;
    resolution_notes?: string;
  };
}

// Transaction types
export type TransactionType = 'RENT' | 'DEPOSIT' | 'EXPENSE' | 'PAYOUT' | 'CHARGE';
export type TransactionStatus = 'PENDING' | 'PAID' | 'OVERDUE' | 'CANCELLED';
export type PaymentMethod = 'BANK_TRANSFER' | 'CREDIT_CARD' | 'CHECK' | 'CASH';

// Transaction interface
export interface Transaction extends CosmicObject {
  type: 'transactions';
  metadata: {
    lease: string | Lease;
    amount: number;
    type: {
      key: TransactionType;
      value: string;
    };
    status: {
      key: TransactionStatus;
      value: string;
    };
    due_date: string;
    payment_date?: string | null;
    payment_method?: {
      key: PaymentMethod;
      value: string;
    };
    notes?: string;
    receipt?: {
      url: string;
      imgix_url: string;
    } | null;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

// Dashboard statistics
export interface DashboardStats {
  totalRevenue: number;
  occupancyRate: number;
  openTickets: number;
  totalProperties: number;
  activeLeases: number;
  pendingPayments: number;
}