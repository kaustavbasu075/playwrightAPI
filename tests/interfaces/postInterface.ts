interface PostRequest {
    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
    bookingdates: bookingDates;
    additionalneeds: string;
}
interface bookingDates {
    checkin: string;
    checkout: string;
}
export { PostRequest, bookingDates };