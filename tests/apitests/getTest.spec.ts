//Import the necessary modules from Playwright
import {test, expect} from '@playwright/test';
import postRequest from '../testdata/postRequest.json';
import { faker } from '@faker-js/faker';
import { getPostRequestData } from '../utils/helper';

test.use({

    baseURL: process.env.BASE_API_URL
});

test('GET request test', async ({ request }) => {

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

//GET API Request
const bookingId = responseBody.bookingid;
const getResponse = await request.get(`/booking/${bookingId}`, {
    headers: {
        'Accept': 'application/json'
    }});
const getResponseBody = await getResponse.json();

expect(getResponse.status()).toBe(200);
expect(getResponse.headers()['content-type']).toContain('application/json');

expect(getResponseBody).toHaveProperty('firstname', postRequest.firstname);
expect(getResponseBody).toHaveProperty('lastname', postRequest.lastname);
expect(getResponseBody).toHaveProperty('totalprice', postRequest.totalprice);
expect(getResponseBody).toHaveProperty('depositpaid', postRequest.depositpaid);
expect(getResponseBody.depositpaid).toBe(postRequest.depositpaid);
}); 

test('GET request test with query params', async ({ request }) => {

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

//GET API Request with query params
const firstnameGet = responseBody.booking.firstname;
const lastnameGet = responseBody.booking.lastname;
const getResponse = await request.get(`/booking`, {
    params: {
        'firstname': firstnameGet,
        'lastname': lastnameGet
    },
    headers: {
        'Accept': 'application/json'
    }});
const getResponseBody = await getResponse.json();

expect(getResponse.status()).toBe(200);
expect(getResponse.headers()['content-type']).toContain('application/json');
expect(getResponseBody.bookingid).not.toBeNull();

}); 
