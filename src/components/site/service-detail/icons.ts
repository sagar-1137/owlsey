import { AppWindow, Boxes, BrainCircuit, Dumbbell, ShoppingCart, Users, Layers, LayoutDashboard, ShoppingBag, Smartphone, Workflow, type LucideIcon } from "lucide-react";

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  "custom-software-development": Boxes,
  "web-application-development": AppWindow,
  "saas-development": Layers,
  "internal-tools-development": LayoutDashboard,
  "mobile-app-development": Smartphone,
  "integration-automation-services": Workflow,
  "ai-integration-services": BrainCircuit,
  "ecommerce-fintech-development": ShoppingBag,
  "gym-fitness-software": Dumbbell,
  "hr-attendance-software": Users,
  "retail-jewellery-software": ShoppingCart,
};
