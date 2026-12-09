export type Language = "en" | "ar";
export type Theme = "dark" | "light";

export type ServiceCategory =
  | "all"
  | "ev_software"
  | "mechanical_body"
  | "care_training";

export type ServiceIconKey =
  | "zap"
  | "battery"
  | "cpu"
  | "code"
  | "shield"
  | "graduation"
  | "wrench"
  | "gauge"
  | "circuit"
  | "wind"
  | "disc"
  | "paintbrush"
  | "search"
  | "droplet"
  | "sparkles";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategory, "all">;
  icon: ServiceIconKey;
  image: string;
  title: LocalizedText;
  description: LocalizedText;
  highlight?: LocalizedText;
  isEV?: boolean;
}

export interface EVCar {
  id: string;
  name: string;
  brand: string;
  year: string;
  image: string;
  bodyStyle: LocalizedText;
  range: string;
  power: string;
  spec: string;
  battery: string;
  acceleration: string;
  chargingSpeed: string;
  drivetrain: string;
  seating: string;
  accentFrom: string;
  accentTo: string;
  silhouette: "suv" | "sedan" | "hatchback" | "coupe";
  description: LocalizedText;
  highlights: LocalizedText[];
}

export interface EVCharger {
  id: string;
  name: string;
  image: string;
  priceEgp: number;
  inStock: boolean;
  power: string;
  connector: string;
  cableLength: string;
  protection: string;
  warranty: LocalizedText;
  type: LocalizedText;
  phase: LocalizedText;
  description: LocalizedText;
  features: LocalizedText[];
  boxContents: LocalizedText[];
}

export interface EVAccessory {
  id: string;
  name: string;
  image: string;
  priceEgp: number;
  inStock: boolean;
  compatibility: LocalizedText;
  category: LocalizedText;
  highlight: string;
  warranty: LocalizedText;
  description: LocalizedText;
  features: LocalizedText[];
  boxContents: LocalizedText[];
}

export type BookingStageIndex = 0 | 1 | 2 | 3;

export type BranchId = "october-main" | "luxury-center";

export interface DiagnosticCheck {
  label: LocalizedText;
  status: "passed" | "in_progress" | "pending";
  value: string;
}

export interface BookingRecord {
  id: string;
  trackingCode: string;
  fullName: string;
  phone: string;
  email: string;
  vehicleModel: string;
  vehicleColor: string;
  mileage: string;
  branch: BranchId;
  serviceId: string;
  preferredDate: string;
  description: string;
  stage: BookingStageIndex;
  createdAt: string;
  isSeeded?: boolean;
  assignedEngineer?: LocalizedText;
  bayNumber?: string;
  estimatedPickup?: LocalizedText;
  batterySoH?: string;
  diagnostics?: DiagnosticCheck[];
  stageNotes?: LocalizedText[];
}

export interface CartItem {
  id: string;
  name: string;
  priceEgp: number;
  category: "charger" | "accessory";
  specLabel: string;
  quantity: number;
}

export type DeliveryMethod = "delivery" | "pickup";
export type PaymentMethod = "cod" | "instapay" | "card_on_delivery";

export interface StoreOrder {
  id: string;
  orderCode: string;
  items: CartItem[];
  subtotalEgp: number;
  shippingEgp: number;
  totalEgp: number;
  customerName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  notes: string;
  createdAt: string;
}
