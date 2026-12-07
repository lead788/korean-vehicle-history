export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestVehicleHistoryInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 차량번호 */
	carNumber: string;
	/** 조회자 본인 주민번호(뒤 7자리 또는 13자리) */
	rrn: string;
	/** 소유자명(법인차는 법인명) */
	ownerName: string;
	/** 받을 항목(쉼표 구분, 생략하면 전체) */
	products?: string;
	/** json(기본), pdf, both */
	format?: string;
}
/** 차량 이력 조회 인증 요청 */
export function requestVehicleHistory(input: RequestVehicleHistoryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetVehicleHistoryInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 차량 이력 결과 조회 */
export function getVehicleHistory(input: GetVehicleHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestVehicleRegisterDocInput {
	/** 차량번호 */
	carNumber: string;
	/** 소유자명(법인차는 법인명) */
	ownerName: string;
	/** json(기본), pdf, both */
	format?: string;
}
/** 자동차등록원부 조회 요청 */
export function requestVehicleRegisterDoc(input: RequestVehicleRegisterDocInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetVehicleRegisterDocInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 자동차등록원부 결과 조회 */
export function getVehicleRegisterDoc(input: GetVehicleRegisterDocInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForVehicleHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForVehicleRegisterDoc(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestVehicleHistory(input: RequestVehicleHistoryInput, options?: ApickOptions): Promise<ApickResponse>;
	getVehicleHistory(input: GetVehicleHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestVehicleRegisterDoc(input: RequestVehicleRegisterDocInput, options?: ApickOptions): Promise<ApickResponse>;
	getVehicleRegisterDoc(input: GetVehicleRegisterDocInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForVehicleHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForVehicleRegisterDoc(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestVehicleHistory;
export default main;
