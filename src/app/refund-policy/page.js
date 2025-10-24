export const metadata = {
  title: "Refund Policy | Swadishh",
  description:
    "Read Swadishh's Refund Policy to understand our rules for order cancellations, failed payments, and refunds.",
};

export default function RefundPolicy() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-orange-600">
        Refund Policy
      </h1>

      <p className="mb-6 text-gray-600 text-center">
        At Swadishh, we value our customers and aim to provide a seamless
        experience. Please read our refund rules carefully.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        1. Order Cancellations
      </h2>
      <p className="text-gray-700 mb-4">
        Orders once confirmed cannot be cancelled after the food preparation
        has started. If you wish to cancel, please contact support immediately.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        2. Payment Issues
      </h2>
      <p className="text-gray-700 mb-4">
        If a payment fails but is deducted from your bank/wallet, please reach
        out to us. We will process a full refund within 3–5 business days.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        3. Order Not Fulfilled
      </h2>
      <p className="text-gray-700 mb-4">
        In rare cases where the home chef cannot fulfill your order, Swadishh
        will issue a full refund or provide a replacement meal.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        4. Refund Method
      </h2>
      <p className="text-gray-700 mb-4">
        Refunds will be processed via the same payment method you used for the
        order. Bank and wallet refunds may take 3–5 business days.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        5. Contact
      </h2>
      <p className="text-gray-700 mb-4">
        For any refund queries, please reach out:
      </p>
      <p className="text-gray-700">
        📧 <strong>Email:</strong> support@swadishh.com
        <br />
        📞 <strong>Phone:</strong> +91 93118 77312
      </p>

      <p className="text-sm text-gray-500 mt-10 text-center">
        © {new Date().getFullYear()} Swadishh. All rights reserved.
      </p>
    </section>
  );
}
