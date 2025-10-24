export const metadata = {
  title: "Privacy Policy | Swadishh",
  description:
    "Read Swadishh's Privacy Policy to understand how we handle your personal data and protect your privacy.",
};

export default function PrivacyPolicy() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-orange-600">
        Privacy Policy
      </h1>

      <p className="mb-6 text-gray-600 text-center">
        At Swadishh, we respect your privacy and are committed to protecting
        your personal information. This policy explains how we collect, use,
        and safeguard your data.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        1. Information We Collect
      </h2>
      <p className="text-gray-700 mb-4">
        - Personal details like name, phone number, email, and address. <br />
        - Payment information via secure gateways. <br />
        - Order history and preferences for personalized services.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        2. How We Use Your Information
      </h2>
      <p className="text-gray-700 mb-4">
        - To process orders and payments. <br />
        - To communicate order updates and promotions. <br />
        - To improve our services and customer experience.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        3. Data Sharing
      </h2>
      <p className="text-gray-700 mb-4">
        We do not sell or rent your personal information. We may share data
        with:
        <br /> - Home chefs for order fulfillment. <br /> - Payment gateways for
        processing transactions. <br /> - Legal authorities if required by law.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        4. Data Security
      </h2>
      <p className="text-gray-700 mb-4">
        We use industry-standard security measures to protect your data,
        including encryption, secure servers, and restricted access.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        5. Cookies & Tracking
      </h2>
      <p className="text-gray-700 mb-4">
        Swadishh may use cookies and analytics tools to enhance user experience
        and track app performance. You can manage cookies in your browser
        settings.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-3 text-orange-500">
        6. Contact
      </h2>
      <p className="text-gray-700 mb-4">
        For privacy-related queries:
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
