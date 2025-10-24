import { WalletData, ApiResponse, ApiError } from "../types";

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = "") {
    this.baseUrl = baseUrl;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error: ApiError = {
        message: `HTTP error! status: ${response.status}`,
        code: "HTTP_ERROR",
        status: response.status,
      };
      throw error;
    }

    try {
      return await response.json();
    } catch (err) {
      const error: ApiError = {
        message: "Failed to parse JSON response",
        code: "PARSE_ERROR",
        status: response.status,
      };
      throw error;
    }
  }

  async getWalletData(): Promise<WalletData> {
    const response = await fetch(`${this.baseUrl}/data/transactions.json`);
    return this.handleResponse<WalletData>(response);
  }

  async getTransaction(id: string): Promise<ApiResponse<any>> {
    const response = await fetch(`${this.baseUrl}/api/transactions/${id}`);
    return this.handleResponse<ApiResponse<any>>(response);
  }
}

export const apiService = new ApiService();
