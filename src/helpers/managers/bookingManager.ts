import {Booking} from "../models/booking/booking";
import {RandomUtils} from "../utils/randomUtils";
import {BookingData} from "../models/booking/bookingData";
import {InstanceAlreadyPickedException} from "../exceptions/instanceAlreadyPickedException";
import {UserSession} from "../user-engine/userSession";
import {BookingsControllerApi} from "../api/controllers/bookingsControllerApi";


export class BookingsManager {
    private readonly bookings: Booking[] = [];
    private readonly pickedBookings: Booking[] = [];
    private readonly threadBookings: Booking[] = [];

    constructor(private readonly randomUtils: RandomUtils,
                private readonly bookingsControllerApi: BookingsControllerApi) {
    }

    createInstance(id: number, bookingData: BookingData): Booking {
        const booking = this.pick(new Booking(id, bookingData));
        this.bookings.push(booking);
        return booking;
    }

    getAllBookings(): Booking[] {
        return this.bookings;
    }

    generateRandomValidBookingData(): BookingData {
        const checkIn = this.randomUtils.generateRandomFutureDate();

        return BookingData.builder()
            .firstname(this.randomUtils.generateRandomString())
            .lastname(this.randomUtils.generateRandomString())
            .totalPrice(this.randomUtils.getRandomNumberInRange(50, 150))
            .isDepositPaid(true)
            .checkIn(checkIn)
            .checkOut(this.randomUtils.generateRandomDateAfterDate(checkIn))
            .additionalNeeds(this.randomUtils.generateRandomString())
            .build();
    }

    getNotPickedBookings(): Booking[] {
        return this.bookings.filter(b => !this.pickedBookings.includes(b));
    }

    pick(booking: Booking): Booking {
        if (this.isPicked(booking)) {
            throw new InstanceAlreadyPickedException(
                `Booking with id ${booking.id} already picked`
            );
        }
        this.pickedBookings.push(booking);
        this.threadBookings.push(booking);
        return booking;
    }

    deleteAllBookings(userSession: UserSession): void {
        this.bookings.forEach(booking => this.deleteBookingById(userSession, booking));
    }

    deleteBookingById(userSession: UserSession, booking: Booking): void {
        this.bookingsControllerApi.deleteBookingById(booking.id, userSession.token?.idToken);
    }

    isPicked(booking: Booking): boolean {
        return this.pickedBookings.includes(booking);
    }

    unpickThreadBookings(): void {
        this.threadBookings.forEach(b =>
            this.pickedBookings.splice(this.pickedBookings.indexOf(b), 1)
        );
        this.threadBookings.length = 0;
    }
}