export class BrowserSetups {
    public readonly hubUrl: string | null;
    public readonly browserName: string;
    public readonly headless: boolean;

    constructor(hubUrl: string, browserName: string, headless: string) {
        this.hubUrl = hubUrl.trim() === "" ? null : hubUrl;
        this.browserName = browserName;
        this.headless = headless.toLowerCase() === 'true';
    }
}