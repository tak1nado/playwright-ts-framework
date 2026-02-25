import {APIRequestContext, APIResponse} from "@playwright/test";
import {BookingData} from '../../models/booking/bookingData';

export class BookingsControllerApi {
    constructor(private readonly request: APIRequestContext) {
    }

    async createNewBooking(data: BookingData): Promise<APIResponse> {
        return this.request.post('/booking', {
            data: {
                firstname: data.firstname,
                lastname: data.lastname,
                totalprice: data.totalPrice,
                depositpaid: data.isDepositPaid,
                bookingdates: {
                    checkin: data.getCheckInDateString(),
                    checkout: data.getCheckOutDateString(),
                },
                additionalneeds: data.additionalNeeds,
            },
        });
    }

    async getBookingById(id: number): Promise<APIResponse> {
        return this.request.get(`/booking/${id}`);
    }

    async getAllBookingIds(params?: Record<string, string>): Promise<APIResponse> {
        return this.request.get('/booking', {
            params,
        });
    }

    async fullUpdateBooking(
        id: number,
        data: BookingData,
        token: string
    ): Promise<APIResponse> {
        return this.request.put(`/booking/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            data: {
                firstname: data.firstname,
                lastname: data.lastname,
                totalprice: data.totalPrice,
                depositpaid: data.isDepositPaid,
                bookingdates: {
                    checkin: data.getCheckInDateString(),
                    checkout: data.getCheckOutDateString(),
                },
                additionalneeds: data.additionalNeeds,
            },
        });
    }

    async partialUpdateBooking(
        id: number,
        data: Partial<BookingData>,
        token: string
    ): Promise<APIResponse> {
        const payload: any = {};

        if (data.firstname) payload.firstname = data.firstname;
        if (data.lastname) payload.lastname = data.lastname;
        if (data.totalPrice !== undefined) payload.totalprice = data.totalPrice;
        if (data.isDepositPaid !== undefined)
            payload.depositpaid = data.isDepositPaid;

        if (data.checkIn || data.checkOut) {
            payload.bookingdates = {};
            if (data.checkIn) payload.bookingdates.checkin = data.getCheckInDateString?.();
            if (data.checkOut) payload.bookingdates.checkout = data.getCheckOutDateString?.();
        }

        if (data.additionalNeeds)
            payload.additionalneeds = data.additionalNeeds;

        return this.request.patch(`/booking/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            data: payload,
        });
    }

    async deleteBookingById(id: number, token: string | undefined): Promise<APIResponse> {
        return this.request.delete(`/booking/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    }
}