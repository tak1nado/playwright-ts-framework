import { BookingsManager } from '../../managers/bookingManager';
import { BookingsControllerApi } from '../controllers/bookingsControllerApi';
import { Booking } from '../../models/booking/booking';
import { InstanceAlreadyPickedException } from '../../exceptions/instanceAlreadyPickedException';
import { BookingResponse } from '../../models/booking/bookingResponse';

export class BookingActions {
    constructor(
        private readonly bookingsManager: BookingsManager,
        private readonly bookingsApi: BookingsControllerApi
    ) {}

    async getCreatedBooking(): Promise<Booking> {
        try {
            /* =========================
               TRY EXISTING
            ========================= */
            const existing = this.bookingsManager.getNotPickedBookings()[0];
            if (existing) {
                return this.bookingsManager.pick(existing);
            }

            /* =========================
               CREATE NEW
            ========================= */
            const bookingData = this.bookingsManager.generateRandomValidBookingData();

            const response = await this.bookingsApi.createNewBooking(bookingData);

            const body = (await response.json()) as BookingResponse;

            if (!body.bookingid || body.bookingid <= 0) {
                throw new Error('Booking was not created correctly');
            }

            return this.bookingsManager.createInstance(body.bookingid, bookingData);
        } catch (error) {
            /* =========================
               RETRY ON PICK CONFLICT
            ========================= */
            if (error instanceof InstanceAlreadyPickedException) {
                return this.getCreatedBooking();
            }

            throw error;
        }
    }
}