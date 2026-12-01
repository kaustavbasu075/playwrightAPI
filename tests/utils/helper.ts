import { PostRequest } from '../interfaces/postInterface';

export async function getPostRequestData(fname: string, lname: string, price: number, deposit: boolean, checkin: string, checkout: string, needs: string) {
    const postRequestData: PostRequest = {
        firstname: fname,
        lastname: lname,
        totalprice: price,
        depositpaid: deposit,
        bookingdates: {
            checkin: checkin,
            checkout: checkout
        },
        additionalneeds: needs
    };
    return postRequestData;
}