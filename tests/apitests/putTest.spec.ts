//Import the necessary modules from Playwright
import {test, expect} from '@playwright/test';
import postRequest from '../testdata/postRequest.json';
import { faker } from '@faker-js/faker';
import { getPostRequestData } from '../utils/helper';
import postAuthRequest from '../testdata/postAuthRequest.json';
import putRequest from '../testdata/putRequest.json';
import patchRequest from '../testdata/patchRequest.json';

test.use({

    baseURL: process.env.BASE_API_URL
});

test('PUT request test', async ({ request }) => {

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


//GET API Request
const bookingId = responseBody.bookingid;
const getResponse = await request.get(`/booking/${bookingId}`, {
    headers: {
        'Accept': 'application/json'
    }});
const getResponseBody = await getResponse.json();

expect(getResponse.status()).toBe(200);
expect(getResponse.headers()['content-type']).toContain('application/json');

//POST Auth Request
const authResponse = await request.post('/auth', {
    data: postAuthRequest,
    headers: {
        'Content-Type': 'application/json'
    }});
const authResponseBody = await authResponse.json();

expect(authResponse.status()).toBe(200);

//PUT API Request
const token = authResponseBody.token;
const putResponse = await request.put(`/booking/${bookingId}`, {
    data: putRequest,
    headers: {
        'Content-Type': 'application/json',
        'Cookie': `token=${token}`
    }});
const putResponseBody = await putResponse.json();

expect(putResponse.status()).toBe(200);
expect(putResponse.headers()['content-type']).toContain('application/json');
expect(putResponseBody).toHaveProperty('firstname', putRequest.firstname);
expect(putResponseBody).toHaveProperty('lastname', putRequest.lastname);
expect(putResponseBody).toHaveProperty('totalprice', putRequest.totalprice);
expect(putResponseBody).toHaveProperty('depositpaid', putRequest.depositpaid);

});
 

test('PATCH request test', async ({ request }) => {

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
const bookingId = responseBody.bookingid;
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

//POST Auth Request
const authResponse = await request.post('/auth', {
    data: postAuthRequest,
    headers: {
        'Content-Type': 'application/json'
    }});
const authResponseBody = await authResponse.json();

expect(authResponse.status()).toBe(200);

//PATCH API Request
const token = authResponseBody.token;
const firstnamePatch = faker.person.firstName();
const requestBody1 = {
    ...patchRequest,
    firstname: firstnamePatch,
  };
const patchResponse = await request.patch(`/booking/${bookingId}`, {
    data: requestBody1,
    headers: {
        'Content-Type': 'application/json',
        'Cookie': `token=${token}`
    }});
    
    const patchResponseBody = await patchResponse.json();
console.log("Patch Response Body: ",await patchResponse.json());
expect(patchResponse.status()).toBe(200);
expect(patchResponse.headers()['content-type']).toContain('application/json');
expect(patchResponseBody).toHaveProperty('firstname', requestBody1.firstname);

});
