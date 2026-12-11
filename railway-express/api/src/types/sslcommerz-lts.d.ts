declare module "sslcommerz-lts" {
    interface SSLCommerzInitResponse {
        GatewayPageURL?: string;
        status?: string;
        [key: string]: unknown;
    }

    export default class SSLCommerzPayment {
        constructor(storeId?: string, storePassword?: string, isLive?: boolean);
        init(data: Record<string, unknown>): Promise<SSLCommerzInitResponse>;
        validate(data: Record<string, unknown>): Promise<Record<string, unknown>>;
    }
}
