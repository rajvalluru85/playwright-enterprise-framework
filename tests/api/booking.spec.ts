import { expect, test } from '@playwright/test';
import { BookingClient, type Booking } from '../../src/api/BookingClient';

const booking: Booking = {
  firstname: 'Ada',
  lastname: 'Lovelace',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2027-01-10', checkout: '2027-01-12' },
  additionalneeds: 'Breakfast',
};

test.describe('Booking API', () => {
  test('created booking can be read back unchanged', async ({ request }) => {
    const client = new BookingClient(request);
    const { bookingid } = await client.create(booking);

    const res = await client.get(bookingid);
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject(booking);

    await client.delete(bookingid);
  });

  test('deleted booking returns 404', async ({ request }) => {
    const client = new BookingClient(request);
    const { bookingid } = await client.create(booking);
    await client.delete(bookingid);

    expect((await client.get(bookingid)).status()).toBe(404);
  });
});
