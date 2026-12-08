import { Building2, Landmark, Network, RadioTower } from "lucide-react";
import type { IndustryId } from "@/data/industries";

export const industryIcon: Record<IndustryId, typeof Landmark> = {
  banking: Landmark,
  telecom: RadioTower,
  csp: Network,
  government: Building2,
};
