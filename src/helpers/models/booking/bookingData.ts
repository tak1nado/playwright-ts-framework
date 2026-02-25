import { LocalDate } from '../../utils/localDate';

export type BookingDataProps = {
    firstname?: string;
    lastname?: string;
    totalPrice?: number;
    isDepositPaid?: boolean;
    checkIn?: LocalDate;
    checkOut?: LocalDate;
    additionalNeeds?: string;
};

export class BookingData {
    firstname?: string;
    lastname?: string;
    totalPrice?: number;
    isDepositPaid?: boolean;
    checkIn?: LocalDate;
    checkOut?: LocalDate;
    additionalNeeds?: string;

    constructor(props: BookingDataProps) {
        Object.assign(this, props);
    }

    /* ---------- BUILDER ---------- */
    static builder(): BookingDataBuilder {
        return new BookingDataBuilder();
    }

    /* ---------- DATE HELPERS ---------- */
    getCheckInDateString(): string {
        return this.checkIn!.toString();
    }

    getCheckOutDateString(): string {
        return this.checkOut!.toString();
    }

    /* ---------- UPDATE ---------- */
    update(newData: BookingData): void {
        Object.entries(newData).forEach(([key, value]) => {
            if (value !== undefined) {
                // @ts-ignore
                this[key] = value;
            }
        });
    }

    /* ---------- COPY ---------- */
    getCopy(): BookingData {
        return new BookingData({ ...this });
    }
}

/* =======================
   BUILDER
======================= */

class BookingDataBuilder {
    private props: BookingDataProps = {};

    firstname(v: string) { this.props.firstname = v; return this; }
    lastname(v: string) { this.props.lastname = v; return this; }
    totalPrice(v: number) { this.props.totalPrice = v; return this; }
    isDepositPaid(v: boolean) { this.props.isDepositPaid = v; return this; }
    checkIn(v: LocalDate) { this.props.checkIn = v; return this; }
    checkOut(v: LocalDate) { this.props.checkOut = v; return this; }
    additionalNeeds(v: string) { this.props.additionalNeeds = v; return this; }

    build(): BookingData {
        return new BookingData(this.props);
    }
}