import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl !mx-auto !p-6 !text-gray-800 !mt-15">
      <h1 className="text-3xl font-bold !mb-4 !mt-4">Privacy Policy</h1>
      <p className="!mb-4 !text-slate-800">
        At <strong>Benford Edition</strong>, we are committed to protecting your privacy in line with the{" "}
        <strong>Kenya Data Protection Act, 2019</strong>. This Privacy Policy explains how we
        collect, use, and safeguard your personal data when engaging with our{" "}
        <strong>real estate services</strong>.
      </p>

      <h2 className="text-xl font-semibold !mt-6 !mb-2">1. Information We Collect</h2>
      <ul className="list-disc !pl-6 space-y-2">
        <li>Personal details such as name, ID/passport number, phone, and email.</li>
        <li>Financial details when processing real estate transactions or deposits.</li>
        <li>Property preferences, location interests, and investment details.</li>
        <li>Website usage data such as IP address and cookies.</li>
      </ul>

      <h2 className="text-xl font-semibold !mt-6 !mb-2">2. How We Use Your Information</h2>
      <ul className="list-disc !pl-6 space-y-2">
        <li>To facilitate property sales, rentals, or investments.</li>
        <li>To comply with <strong>Kenyan property, land, and anti-money laundering laws</strong>.</li>
        <li>To share legitimate listings, offers, and luxury property opportunities.</li>
        <li>To improve user experience and website functionality.</li>
      </ul>

      <h2 className="text-xl font-semibold !mt-6 !mb-2">3. Data Sharing & Compliance</h2>
      <p className="!text-slate-800">
        We may share your data with authorized third parties, including property valuers, surveyors,
        financial institutions, or government agencies where legally required (e.g.,{" "}
        <strong>Ministry of Lands & Physical Planning</strong>).
      </p>

      <h2 className="text-xl font-semibold !mt-6 !mb-2">4. Your Rights</h2>
      <ul className="list-disc !pl-6 space-y-2">
        <li>Access and correct your personal data.</li>
        <li>Request deletion of data not required by law.</li>
        <li>Withdraw consent to marketing communication.</li>
        <li>Lodge a complaint with the Office of the Data Protection Commissioner (ODPC).</li>
      </ul>

      <h2 className="text-xl font-semibold !mt-6 !mb-2">5. Contact Us</h2>
      <p className="!mb-4 !mt-4 !text-slate-800">
        For privacy-related inquiries, contact: <br />
        <strong>Email:</strong> benford.edition@gmail.com <br />
        <strong>Phone:</strong> +254 723 753607
        <strong>Phone:</strong> +254 705 429 463
      </p>
    </div>
  );
};

export default PrivacyPolicy;
