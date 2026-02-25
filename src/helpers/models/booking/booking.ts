import { BookingData } from './bookingData';

export class Booking {
    constructor(
        public readonly id: number,
        public readonly bookingData: BookingData
    ) {}

    update(newBookingData?: BookingData): void {
        if (newBookingData) {
            this.bookingData.update(newBookingData);
        }
    }
}