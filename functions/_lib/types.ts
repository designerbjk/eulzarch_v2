export interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ success: boolean; meta?: { last_row_id?: number } }>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

export interface AssetsBindingLike {
  fetch(request: Request): Promise<Response>;
}

export interface CasesEnv {
  DB?: D1DatabaseLike;
  ASSETS: AssetsBindingLike;
}

export interface PagesFunctionContext<Params = Record<string, string>> {
  request: Request;
  env: CasesEnv;
  params: Params;
  next: () => Promise<Response>;
}
