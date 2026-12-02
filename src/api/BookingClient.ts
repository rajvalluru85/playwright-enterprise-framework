import { expect, type APIRequestContext } from '@playwright/test';

export type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
};

interface CreatedBooking {
  bookingid: number;
  booking: Booking;
}

const JSON_HEADERS = { Accept: 'application/json' };

/** Typed wrapper over the Restful-Booker API so specs read as intent, not HTTP plumbing. */
export class BookingClient {
  constructor(private readonly request: APIRequestContext) {}

  async create(booking: Booking): Promise<CreatedBooking> {
    const res = await this.request.post('/booking', { data: booking, headers: JSON_HEADERS });
    expect(res.status()).toBe(200);
    return (await res.json()) as CreatedBooking;
  }

  get(id: number) {
    return this.request.get(`/booking/${id}`, { headers: JSON_HEADERS });
  }

  async delete(id: number): Promise<void> {
    const auth = await this.request.post('/auth', {
      data: { username: 'admin', password: 'password123' },
    });
    const { token } = (await auth.json()) as { token: string };
    const res = await this.request.delete(`/booking/${id}`, { headers: { Cookie: `token=${token}` } });
    expect(res.status()).toBe(201);
  }
}
