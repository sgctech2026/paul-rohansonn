/**
 * Temporary replacement copy for the purchase flow
 * ("/cart", "/checkout", "/order-confirmation").
 * Meant to be swapped later — no strings are hardcoded in the JSX.
 */

export type CheckoutFlowContent = {
  cart: {
    heading: string;
    freeShippingApplied: string;
    freeShippingThreshold: string;
    assurances: string[];
    checkout: string;
    continueShopping: string;
    empty: { heading: string; body: string; button: string };
  };
  checkout: {
    heading: string;
    sections: { contact: string; shipping: string; delivery: string; payment: string };
    helpers: { contact: string; shipping: string; delivery: string; payment: string };
    paymentSubtexts: { cod: string; card: string; gcash: string; bank: string };
    paymentDetails: { gcash: string; bank: string };
    placeOrder: string;
    terms: { before: string; link: string; after: string };
    errors: {
      email: string;
      emailInvalid: string;
      mobile: string;
      mobileInvalid: string;
      street: string;
      province: string;
      postal: string;
    };
  };
  confirmation: {
    heading: string;
    body: string;
    sections: { items: string; shipping: string; estimatedDelivery: string };
    addressFallback: string;
    itemsFallback: string;
    addressFallback: "No delivery address on this order.",
    itemsFallback: "No items on this order.",
    statusHelper: string;
    trackOrder: string;
    continueShopping: string;
    support: { before: string; link: string };
  };
};

export const CHECKOUT_FLOW: CheckoutFlowContent = {
  cart: {
    heading: "Cart",
    freeShippingApplied: "Free insured shipping applied.",
    freeShippingThreshold: "Free shipping on orders over ₱7,500.00.",
    assurances: ["Secure checkout", "Insured shipping", "14-day returns"],
    checkout: "Checkout",
    continueShopping: "Continue shopping",
    empty: {
      heading: "Your cart is empty",
      body: "Browse the collection to add a watch.",
      button: "Shop watches",
    },
  },
  checkout: {
    heading: "Checkout",
    sections: {
      contact: "Contact",
      shipping: "Shipping address",
      delivery: "Delivery method",
      payment: "Payment",
    },
    helpers: {
      contact: "We use this to send your order confirmation and delivery updates.",
      shipping: "Watches are delivered by insured courier and require a signature.",
      delivery: "Dispatch is within two business days of the order.",
      payment: "All prices include VAT.",
    },
    paymentSubtexts: {
      cod: "Pay the courier on arrival. A ₱100.00 handling fee applies.",
      card: "Processed securely. Card details are not stored.",
      gcash: "You will receive payment instructions after placing the order.",
      bank: "Your order is held for 24 hours pending transfer.",
    },
    paymentDetails: {
      gcash: "A payment link is sent to your email once the order is placed. The order is packed as soon as the payment clears.",
      bank: "Account details are sent to your email once the order is placed. Send the reference number back to client care to confirm the transfer.",
    },
    placeOrder: "Place order",
    terms: {
      before: "By placing this order you agree to the ",
      link: "terms of sale",
      after: ".",
    },
    errors: {
      email: "Enter your email address",
      emailInvalid: "Enter a valid email address",
      mobile: "Enter your mobile number",
      mobileInvalid: "Enter a valid mobile number",
      street: "Enter your street address",
      province: "Select a province",
      postal: "Enter your postal code",
    },
  },
  confirmation: {
    heading: "Order confirmed",
    body: "A confirmation was sent to your email.",
    sections: {
      items: "Items",
      shipping: "Shipping",
      estimatedDelivery: "Estimated delivery",
    },
    addressFallback: "No delivery address on this order.",
    itemsFallback: "No items on this order.",
    statusHelper: "You will receive tracking details once your order is dispatched.",
    trackOrder: "Track order",
    continueShopping: "Continue shopping",
    support: { before: "Questions about your order? ", link: "Contact us" },
  },
};
