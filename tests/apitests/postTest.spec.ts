//Import the necessary modules from Playwright
import {test, expect} from '@playwright/test';
import postRequest from '../testdata/postRequest.json';
import { faker } from '@faker-js/faker';
import { getPostRequestData } from '../utils/helper';

test.use({

    baseURL: process.env.BASE_API_URL
});

test('POST request test', async ({ request }) => {

const response = await request.post('/booking', {
    data: postRequest,
    headers: {
        'Content-Type': 'application/json'
    }});
const responseBody = await response.json();

expect(response.status()).toBe(200);
expect(response.headers()['content-type']).toContain('application/json');


expect(responseBody).toHaveProperty('bookingid');
expect(responseBody.bookingid).toBeGreaterThan(0);

expect(responseBody.booking).toHaveProperty('lastname');
expect(responseBody.booking).toHaveProperty('firstname');
expect(responseBody.booking).toHaveProperty('lastname');

expect(responseBody.booking).toHaveProperty('firstname', postRequest.firstname);
expect(responseBody.booking).toHaveProperty('lastname', postRequest.lastname);
expect(responseBody.booking).toHaveProperty('totalprice', postRequest.totalprice);
expect(responseBody.booking).toHaveProperty('depositpaid', postRequest.depositpaid);
expect(responseBody.booking.depositpaid).toBe(postRequest.depositpaid);

expect(responseBody.booking.bookingdates).toHaveProperty('checkin', postRequest.bookingdates.checkin);
expect(responseBody.booking.bookingdates).toHaveProperty('checkout', postRequest.bookingdates.checkout);
expect(responseBody.booking.additionalneeds).toBe(postRequest.additionalneeds);

}); 

test('POST request test with fake data', async ({ request }) => {

    const firstname = faker.person.firstName();
    const lastname = faker.person.lastName();
    const totalprice = faker.number.int({ min: 5, max: 10 });

    const requestBody = {
    ...postRequest,
    firstname,
    lastname,
    totalprice,
  };

    const response = await request.post('/booking', {
    data: requestBody,
    headers: {
        'Content-Type': 'application/json'
    }});
const responseBody = await response.json();

expect(response.status()).toBe(200);
expect(response.headers()['content-type']).toContain('application/json');


expect(responseBody).toHaveProperty('bookingid');
expect(responseBody.bookingid).toBeGreaterThan(0);

expect(responseBody.booking).toHaveProperty('lastname');
expect(responseBody.booking).toHaveProperty('firstname');
expect(responseBody.booking).toHaveProperty('lastname');

expect(responseBody.booking).toHaveProperty('firstname', requestBody.firstname);
expect(responseBody.booking).toHaveProperty('lastname', requestBody.lastname);
expect(responseBody.booking).toHaveProperty('totalprice', requestBody.totalprice);
expect(responseBody.booking).toHaveProperty('depositpaid', requestBody.depositpaid);
expect(responseBody.booking.depositpaid).toBe(requestBody.depositpaid);

expect(responseBody.booking.bookingdates).toHaveProperty('checkin', requestBody.bookingdates.checkin);
expect(responseBody.booking.bookingdates).toHaveProperty('checkout', requestBody.bookingdates.checkout);
expect(responseBody.booking.additionalneeds).toBe(requestBody.additionalneeds);

}); 

test('POST request test with dynamic typesafe data', async ({ request }) => {

    const firstname = faker.person.firstName();
    const lastname = faker.person.lastName();
    const totalprice = faker.number.int({ min: 5, max: 10 });

    const requestBody = await getPostRequestData(firstname, lastname, totalprice, true, '2024-06-01', '2024-06-10', 'Breakfast');

    const response = await request.post('/booking', {
    data: requestBody,
    headers: {
        'Content-Type': 'application/json'
    }});
const responseBody = await response.json();

expect(response.status()).toBe(200);
expect(response.headers()['content-type']).toContain('application/json');


expect(responseBody).toHaveProperty('bookingid');
expect(responseBody.bookingid).toBeGreaterThan(0);

expect(responseBody.booking).toHaveProperty('lastname');
expect(responseBody.booking).toHaveProperty('firstname');
expect(responseBody.booking).toHaveProperty('lastname');

expect(responseBody.booking).toHaveProperty('firstname', requestBody.firstname);
expect(responseBody.booking).toHaveProperty('lastname', requestBody.lastname);
expect(responseBody.booking).toHaveProperty('totalprice', requestBody.totalprice);
expect(responseBody.booking).toHaveProperty('depositpaid', requestBody.depositpaid);
expect(responseBody.booking.depositpaid).toBe(requestBody.depositpaid);

expect(responseBody.booking.bookingdates).toHaveProperty('checkin', requestBody.bookingdates.checkin);
expect(responseBody.booking.bookingdates).toHaveProperty('checkout', requestBody.bookingdates.checkout);
expect(responseBody.booking.additionalneeds).toBe(requestBody.additionalneeds);

}); 