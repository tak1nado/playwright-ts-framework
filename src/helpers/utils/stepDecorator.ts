import { test } from '@playwright/test';

export function step(message?: string) {
    return function <This, Args extends any[], Return>(
        target: (this: This, ...args: Args) => Promise<Return>,
        context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Promise<Return>>
    ) {
        return async function (this: This, ...args: Args): Promise<Return> {
            let stepName = message || String(context.name);

            if (message && args.length > 0) {
                stepName = message.replace(/{(\d+)}/g, (_, index) => {
                    const arg = args[Number(index)]; // Приводим index к числу
                    if (arg && typeof arg === 'object') {
                        return (
                            (arg as any).genderText ||
                            (arg as any).subjectText ||
                            (arg as any).hobbyText ||
                            (arg as any).cityText ||
                            (arg as any).stateText ||
                            arg.toString?.() ||
                            JSON.stringify(arg)
                        );
                    }
                    return String(arg);
                });
            }

            return await test.step(stepName, async () => {
                return await target.apply(this, args);
            });
        };
    };
}