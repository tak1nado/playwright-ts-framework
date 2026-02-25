export interface BookingResponse {
    bookingid: number;
    booking: BookingDataResponse;
}

export interface BookingDataResponse {
    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
    additionalneeds?: string;
    bookingdates: BookingDatesResponse;
}

export interface BookingDatesResponse {
    checkin: string;   // yyyy-MM-dd
    checkout: string;  // yyyy-MM-dd
}