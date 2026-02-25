import {TestKeyword} from "../../helpers/utils/testKeyword";

export abstract class BaseSteps {
    protected constructor(
        protected readonly store: Map<TestKeyword, any>
    ) {}

    protected getFromStore<T>(key: TestKeyword): T {
        return this.store.get(key);
    }

    protected putToStore<T>(key: TestKeyword, value: T): void {
        this.store.set(key, value);
    }
}