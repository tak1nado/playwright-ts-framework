import {BookingActions} from "../../helpers/api/actions/bookingActions";
import {TestKeyword} from "../../helpers/utils/testKeyword";
import {BaseSteps} from "./baseSteps";
import {test} from "@playwright/test";

export class ApiSteps extends BaseSteps {
    constructor(private readonly bookingActions: BookingActions,
                store: Map<TestKeyword, any>
    ) {
    super(store);
}

    async bookingIsCreated(): Promise<void> {
        await test.step('Booking is created', async () => {
            const booking = await this.bookingActions.getCreatedBooking();
            this.store.set(TestKeyword.BOOKING, booking);
        });
    }
}