// lib/api/client.ts
import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
} from "axios";
import { authStore } from "@/store";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3000/api/v1";

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        "Content-Type": "application/json",
      },
      timeout: 15000,
    });

    // Attach token to each request if available
    this.client.interceptors.request.use(
      (config) => {
        const token = authStore.getState().token;
        if (token) {
          config.headers = {
            ...config.headers,
            Authorization: `Bearer ${token}`,
          };
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Handle 401 responses without redirect
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          console.warn(
            "Unauthorized: clearing token"
          );
          this.clearToken();
          // Optionally, you can trigger a modal login callback here
          // e.g., window.dispatchEvent(new Event('open-login-modal'))
        }
        return Promise.reject(error);
      }
    );
  }

  // Set token in store, localStorage, and cookie
  setToken(token: string) {
    authStore.getState().setToken(token);

    if (typeof window !== "undefined") {
      // Update localStorage
      try {
        const current = localStorage.getItem(
          "auth-storage"
        );
        if (current) {
          const parsed = JSON.parse(current);
          parsed.state.token = token;
          localStorage.setItem(
            "auth-storage",
            JSON.stringify(parsed)
          );
        }
      } catch (e) {
        console.error(
          "Error updating localStorage:",
          e
        );
      }

      // Set cookie
      document.cookie = `auth-token=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
    }
  }

  // Clear token from store, localStorage, and cookie
  clearToken() {
    authStore.getState().logout();

    if (typeof window !== "undefined") {
      document.cookie =
        "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    }
  }

  // HTTP methods
  async get<T>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.get<T>(
      url,
      config
    );
    return response.data;
  }

  async post<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.post<T>(
      url,
      data,
      config
    );
    return response.data;
  }

  async put<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.put<T>(
      url,
      data,
      config
    );
    return response.data;
  }

  async patch<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.patch<T>(
      url,
      data,
      config
    );
    return response.data;
  }

  async delete<T>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.delete<T>(
      url,
      config
    );
    return response.data;
  }
}

export const apiClient = new ApiClient();
