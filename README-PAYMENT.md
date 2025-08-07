# Razorpay Payment Integration

This application includes a simulated Razorpay payment gateway integration for processing venue bookings and equipment rentals.

## Features

- Secure payment processing for venue bookings and equipment rentals
- Razorpay checkout modal with payment options
- Payment verification system
- Receipt generation
- Mobile-responsive design

## Implementation Details

### Components

1. **PaymentModal**: A reusable React component that handles the payment flow
2. **Payment Gateway Utility**: A service for handling payment initialization and verification

### Payment Flow

1. User selects a venue to book or equipment to rent
2. User fills in booking/rental details
3. When user clicks "Confirm Booking" or "Confirm Rental," a payment modal appears
4. User completes the payment
5. Upon successful payment, the booking/rental is confirmed

### Test Mode

The current implementation uses Razorpay's test mode. In a production environment, you would:

1. Use environment variables for API keys
2. Implement server-side payment verification
3. Add more robust error handling
4. Store payment details in a database

## Setup Instructions

### Razorpay Test Credentials

For testing, you can use these credentials:

- **Card Number**: 4111 1111 1111 1111
- **Expiry**: Any future date
- **CVV**: Any 3-digit number
- **Name**: Any name
- **3D Secure Password**: 1234

## Security Considerations

In a production environment:

1. **Never store API keys in client-side code**
2. Always verify payments on the server side
3. Use HTTPS for all payment-related communication
4. Implement proper logging and monitoring
5. Set up webhooks for asynchronous payment events

## Customization

The payment integration can be customized by modifying:

1. The `paymentGateway.ts` utility file
2. The `PaymentModal.tsx` component
3. The integration in `BookingModal.tsx` and `RentalModal.tsx`

## Troubleshooting

Common issues:

1. **Payment modal not appearing**: Check state management in the booking/rental components
2. **Payment failing**: Verify test credentials are entered correctly
3. **Integration issues**: Check browser console for errors

For more information, visit [Razorpay Documentation](https://razorpay.com/docs/) 