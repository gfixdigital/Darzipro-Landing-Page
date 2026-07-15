export enum OrderStatus {
  PENDING = 'Pending',
  CUTTING = 'Cutting',
  STITCHING = 'Stitching',
  TRIAL = 'Trial',
  READY = 'Ready to Deliver',
  DELIVERED = 'Delivered'
}

export enum ShopType {
  BESPOKE = 'Bespoke Tailoring',
  BRIDAL = 'Bridal & Groom Wear',
  CASUAL = 'Casual & Pret',
  UNIFORM = 'Uniforms & Corporate',
  MULTI_SHOP = 'Multi-Shop Franchise'
}

export interface Measurements {
  chest?: number;
  waist?: number;
  hip?: number;
  shoulder?: number;
  sleeveLength?: number;
  neck?: number;
  length?: number;
  inseam?: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  measurements: Measurements;
  notes?: string;
  createdAt: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  dressType: string;
  status: OrderStatus;
  price: number;
  advancePayment: number;
  balance: number;
  dueDate: string;
  assignedStaffId?: string;
  assignedStaffName?: string;
  shopId: string;
  createdAt: string;
}

export interface Staff {
  id: string;
  name: string;
  role: 'Master Cutter' | 'Stitcher' | 'Finishing Specialist';
  payoutRate: number; // piece-rate wage
  activeOrders: number;
}

export interface Shop {
  id: string;
  name: string;
  location: string;
  ordersCount: number;
  revenue: number;
}

export interface WaitlistSignup {
  id: string;
  name: string;
  email: string;
  phone: string;
  shopName: string;
  shopType: ShopType;
  employeesCount: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  shopName: string;
  location: string;
  quote: string;
  avatarUrl: string;
  rating: number;
  statsImprovement?: string;
}
