export const metadata = {
  title: "Shipping Policy | Swadishh",
  description:
    "Swadishh Shipping Policy — How we deliver fresh homemade meals safely and on time.",
};

export default function ShippingPolicy() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-orange-600">
        Delivery/Shipping Policy
      </h1>

      <p className="mb-6 text-gray-600 text-center">
        At Swadishh, we take pride in delivering fresh, homemade meals directly
        from our home chefs to your doorstep. Here’s everything you need to know
        about how we handle deliveries.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        1. Delivery Coverage
      </h2>
      <p className="text-gray-700 mb-4">
        Currently, Swadishh delivers within Gurgaon city limits. We do not ship
        meals outside this area, as our focus is on delivering fresh,
        homemade food safely and quickly.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        2. Delivery Process
      </h2>
      <p className="text-gray-700 mb-4">
        After your order is confirmed, our partnered home chef prepares the meal
        and a Swadishh delivery executive delivers it to your specified address.
        We aim to deliver within the estimated time provided during checkout.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        3. Order Tracking
      </h2>
      <p className="text-gray-700 mb-4">
        You can track your order status through our Swadishh app or website.
        You will receive updates about meal preparation and expected delivery
        time.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        4. Food Handling & Safety
      </h2>
      <p className="text-gray-700 mb-4">
        All meals are prepared by independent home chefs. Swadishh ensures that
        meals are handled hygienically and delivered promptly to maintain
        freshness. We advise customers to consume meals immediately upon
        delivery.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        5. Delivery Issues
      </h2>
      <p className="text-gray-700 mb-4">
        In the rare event of delayed or failed deliveries, please contact our
        support team immediately. We will resolve the issue either by
        replacement, refund, or compensation at our discretion.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        6. Contact Us
      </h2>
      <p className="text-gray-700 mb-4">
        For any questions regarding delivery:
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
