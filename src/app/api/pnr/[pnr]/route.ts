import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ pnr: string }> }
) {
  const pnr = (await params).pnr;

  // Basic validation
  if (!pnr || pnr.length !== 10 || !/^\d+$/.test(pnr)) {
    return NextResponse.json({ status: false, message: "Invalid PNR Number" }, { status: 400 });
  }

  // Check if API key exists
  const apiKey = process.env.RAPIDAPI_KEY;
  if (!apiKey) {
    return NextResponse.json({ 
      status: false, 
      message: "API Key is missing. Please add RAPIDAPI_KEY to your .env.local file to fetch live IRCTC data." 
    }, { status: 500 });
  }

  try {
    // Using the irctc1 provider as it was the one confirmed working
    // The PNR is passed as a query parameter for this provider
    const response = await fetch(`https://irctc1.p.rapidapi.com/api/v3/getPNRStatus?pnrNumber=${pnr}`, {
      headers: {
        'x-rapidapi-key': apiKey,
        'x-rapidapi-host': 'irctc1.p.rapidapi.com',
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    
    // Check if the API returned an error. We log it to the server console to help debugging if it fails.
    if (!response.ok) {
       console.error("API Error Response:", data);
       return NextResponse.json({ status: false, message: data.message || "Failed to fetch PNR status from IRCTC." }, { status: response.status });
    }

    // Since third-party APIs have different response structures, we try to gracefully extract the data.
    // Some APIs return data wrapped in 'data' or 'result', others return it at the root.
    // We'll search across all common levels to find each field.
    const findField = (...keys: string[]) => {
      const levels = [data, data.data, data.result, data.Result, (data.data || {}).journeyDetails, (data.data || {}).otherDetails, (data.result || {}).journeyDetails].filter(l => l && typeof l === 'object');
      for (const key of keys) {
        for (const level of levels) {
          if (level[key] !== undefined && level[key] !== null) return level[key];
        }
      }
      return undefined;
    };

    // Extracting fields using the robust search
    const pnrNumber = findField('pnrNumber', 'Pnr', 'pnr', 'PNR') || pnr;
    const trainNo = findField('trainNumber', 'TrainNo', 'trainNo', 'train_no', 'TrainNumber') || "N/A";
    const trainName = findField('trainName', 'TrainName', 'trainName', 'train_name') || "Unknown Train";
    const doj = findField('boardingDate', 'Doj', 'doj', 'DateOfJourney', 'JourneyDate', 'journeyDate', 'Date') || "N/A";
    const quota = findField('quota', 'Quota') || "GN";
    const sourceStation = findField('from', 'sourceStation', 'Source', 'From', 'FromStation') || "";
    const destinationStation = findField('to', 'destinationStation', 'Destination', 'To', 'ToStation') || "";
    const reservationUpTo = findField('reservedUpto', 'reservationUpTo', 'ReservationUpto', 'To') || "";
    const boardingPoint = findField('boardingPoint', 'BoardingPoint', 'From') || "";
    const journeyClass = findField('class', 'Class', 'JourneyClass') || "";
    const bookingDate = findField('bookingDate', 'BookingDate') || "N/A";
    
    // Charting Status
    const chartingStatus = findField('chartingStatus', 'ChartPrepared', 'chartPrepared', 'ChartStatus');
    const chartPrepared = chartingStatus === true || chartingStatus === "CHART PREPARED" || chartingStatus === "Chart Prepared";

    // Passengers - special handling for array
    let passengersArrInput = findField('passengerDetails', 'PassengerStatus', 'passengerInfo', 'PassengerList', 'passengers', 'Passenger', 'passenger_status');
    const passengersArr = Array.isArray(passengersArrInput) ? passengersArrInput : [];

    if (!pnrNumber && trainNo === "N/A") {
        console.error("Unexpected API Structure:", JSON.stringify(data).slice(0, 500));
        return NextResponse.json({ 
          status: false, 
          message: "Could not identify PNR data structure. Please check if the PNR is valid." 
        }, { status: 500 });
    }

    // Extracting probability with smarter parsing - extremely exhaustive search
    const firstPassenger = passengersArr[0] || {};
    const rawProb = findField('confirmationProbability', 'probability', 'prob', 'ExpectedConfirmation', 'prediction', 'Probability', 'confirmation_probability') || 
                    (data.pnr_info || {}).probability || 
                    (data.pnr_info || {}).confirmation_probability ||
                    (data.predictions || {}).confirmation ||
                    firstPassenger.probability || 
                    firstPassenger.confirmationProbability || 
                    firstPassenger.prob;

    let chance = 0;
    if (rawProb !== undefined && rawProb !== null) {
      const val = typeof rawProb === 'object' ? (rawProb.chance || rawProb.probability || rawProb.confirmation) : rawProb;
      const parsed = typeof val === 'string' ? parseFloat(val.replace('%', '')) : val;
      if (!isNaN(parsed)) {
        // Handle 0.85 -> 85 and 85 -> 85
        chance = (parsed <= 1 && parsed > 0) ? Math.round(parsed * 100) : Math.round(parsed);
      }
    }

    // Map the resolved fields to our expected format
    const transformedData = {
      status: true,
      message: "Success",
      data: {
        pnr: pnrNumber,
        trainNo,
        trainName,
        doj,
        bookingDate,
        quota,
        destinationDoj: doj,
        sourceStation,
        destinationStation,
        reservationUpTo,
        boardingPoint,
        class: journeyClass,
        chartPrepared,
        boardingStationName: sourceStation,
        destinationStationName: destinationStation,
        passengerInfo: passengersArr.map((p: any, index: number) => ({
          passengerSerialNumber: p.passengerNo ? parseInt(p.passengerNo.replace(/\D/g, '')) : (p.PassengerSerialNumber || p.Number || index + 1),
          currentStatus: p.currentStatus || p.CurrentStatus || p.Status || p.status || "",
          currentCoachId: p.coachNo || p.CurrentCoach || p.currentCoachId || p.Coach || "",
          currentBerthNo: p.CurrentBerthNo || p.currentBerthNo || p.Berth || "",
          currentBerthCode: p.CurrentBerthCode || p.currentBerthCode || p.BerthCode || "", 
          bookingStatus: p.bookingStatus || p.BookingStatus || "",
          bookingCoachId: p.BookingCoach || p.bookingCoachId || "",
          bookingBerthNo: p.BookingBerthNo || p.bookingBerthNo || "",
          bookingBerthCode: p.BookingBerthCode || p.bookingBerthCode || "",
        })),
        prediction: rawProb ? {
          chance: chance || 50,
          status: "Estimated probability of confirmation"
        } : undefined
      }
    };

    return NextResponse.json(transformedData);
  } catch (error: any) {
    console.error("Fetch Error:", error);
    return NextResponse.json({ status: false, message: error.message || "An error occurred while fetching live data." }, { status: 500 });
  }
}
