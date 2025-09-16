export const simulateLatency = <T>(result: T, ms = 600): Promise<T> => new Promise((res) => setTimeout(() => res(result), ms));

export const isValidEmail = (email?: string) => !!email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
