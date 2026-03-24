export interface Passenger {
  passengerSerialNumber: number;
  currentStatus: string;
  currentCoachId: string;
  currentBerthNo: string;
  currentBerthCode: string;
  bookingStatus: string;
  bookingCoachId: string;
  bookingBerthNo: string;
  bookingBerthCode: string;
}

export interface PnrData {
  pnr: string;
  trainNo: string;
  trainName: string;
  doj: string;
  bookingDate: string;
  quota: string;
  destinationDoj: string;
  sourceStation: string;
  destinationStation: string;
  reservationUpTo: string;
  boardingPoint: string;
  class: string;
  chartPrepared: boolean;
  boardingStationName: string;
  destinationStationName: string;
  passengerInfo: Passenger[];
  prediction?: {
    chance: number;
    status: string;
  };
}
