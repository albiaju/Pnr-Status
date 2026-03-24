import { PnrData } from "../types/pnr";

export class PnrService {
  static async fetchStatus(pnr: string): Promise<PnrData> {
    const response = await fetch(`/api/pnr/${pnr}`);
    const data = await response.json();

    if (!response.ok || !data.status) {
      throw new Error(data.message || "Failed to fetch PNR status");
    }

    return data.data;
  }
}
