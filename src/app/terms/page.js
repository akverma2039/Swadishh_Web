export const metadata = {
  title: "Terms & Conditions | Swadishh",
  description:
    "Read the terms and conditions of Swadishh — your trusted homemade food platform connecting moms and food lovers in Gurgaon.",
};

export default function TermsAndConditions() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-orange-600">
        Terms & Conditions
      </h1>

      <p className="mb-6 text-gray-600 text-center">
        Welcome to Swadishh! These Terms and Conditions outline the rules and
        regulations for using our platform, which connects home chefs (moms) and
        customers looking for authentic homemade food.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        1. Acceptance of Terms
      </h2>
      <p className="text-gray-700 mb-4">
        By accessing or using the Swadishh platform, you agree to comply with
        these Terms. If you do not agree, please refrain from using our
        services.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        2. Platform Overview
      </h2>
      <p className="text-gray-700 mb-4">
        Swadishh is a platform that connects local home chefs (“Moms”) with
        customers seeking homemade meals. Swadishh facilitates order placement,
        payment processing, and communication between both parties. The
        preparation and quality of food are the responsibility of the respective
        home chef.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        3. User Accounts
      </h2>
      <p className="text-gray-700 mb-4">
        You are responsible for maintaining the confidentiality of your account
        details and for all activities under your account. Misuse of the app,
        false information, or fraudulent activities may result in suspension or
        permanent termination of your account.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        4. Ordering & Payments
      </h2>
      <p className="text-gray-700 mb-4">
        Orders placed through Swadishh are confirmed once payment is
        successfully processed via Razorpay or any other supported gateway.
        Swadishh acts as an intermediary to collect payments on behalf of the
        home chef. Any refund or dispute will be resolved as per our Refund
        Policy.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        5. Cancellation & Refunds
      </h2>
      <p className="text-gray-700 mb-4">
        Orders once confirmed cannot be cancelled after preparation has begun.
        Refunds will only be processed for valid cases such as failed
        transactions or unfulfilled orders. Please refer to our Refund Policy
        for detailed terms.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        6. Food Quality & Liability
      </h2>
      <p className="text-gray-700 mb-4">
        All meals are prepared by independent home chefs. While Swadishh takes
        hygiene and safety seriously, we are not responsible for food quality,
        allergies, or health issues arising from consumption. Customers are
        encouraged to check meal ingredients before ordering.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        7. Chef (Mom) Responsibilities
      </h2>
      <p className="text-gray-700 mb-4">
        Home chefs must ensure that all meals are freshly prepared, hygienic,
        and delivered within the committed time. Misuse of the platform, fake
        listings, or violations of local food regulations may result in account
        deactivation.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        8. Intellectual Property
      </h2>
      <p className="text-gray-700 mb-4">
        All content, logos, branding, and materials on the Swadishh platform are
        the intellectual property of Swadishh and cannot be used or reproduced
        without prior written consent.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        9. Privacy
      </h2>
      <p className="text-gray-700 mb-4">
        We respect your privacy and handle your personal data responsibly. For
        details, please review our{" "}
        <a href="/privacy-policy" className="text-orange-500 underline">
          Privacy Policy
        </a>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        10. Changes to Terms
      </h2>
      <p className="text-gray-700 mb-4">
        Swadishh reserves the right to update or modify these Terms & Conditions
        at any time. Any changes will be reflected on this page with an updated
        date.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        11. Contact Us
      </h2>
      <p className="text-gray-700 mb-4">
        For questions, feedback, or complaints regarding these Terms, please
        contact us at:
      </p>
      <p className="text-gray-700">
        📧 <strong>Email:</strong> support@swadishh.com
        <br />
        📍 <strong>Location:</strong> Gurgaon, Haryana, India
      </p>

      <p className="text-sm text-gray-500 mt-10 text-center">
        © {new Date().getFullYear()} Swadishh. All rights reserved.
      </p>
    </section>
  );
}
