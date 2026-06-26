import React, { useState } from "react";

const CookieSettings = () => {
  const [cookies, setCookies] = useState({
    essential: true,
    analytics: false,
    marketing: false,
    property: false,
  });

  const handleToggle = (type) => {
    if (type === "essential") return; // essential cookies cannot be disabled
    setCookies({ ...cookies, [type]: !cookies[type] });
  };

  const handleSave = () => {
    alert("Your cookie preferences have been saved.");
  };

  return (
    <div className="max-w-3xl !mx-auto !p-6 !text-gray-800 !mt-18">
      <h1 className="text-2xl font-bold !mb-4">Cookie Settings</h1>
      <p className="!mb-6 !text-gray-600">
        We use cookies in accordance with the <strong>Kenya Data Protection Act, 2019</strong> and{" "}
        global standards. Cookies help us deliver tailored{" "}
        <strong>real estate listings, investment opportunities, and luxury property updates</strong>.
      </p>

      <div className="!space-y-4">
        <div className="flex items-center justify-between border !p-3 rounded-lg">
          <span>Essential Cookies (Required)</span>
          <input type="checkbox" checked disabled />
        </div>
        <div className="flex items-center justify-between border !p-3 rounded-lg">
          <span>Analytics Cookies</span>
          <input
            type="checkbox"
            checked={cookies.analytics}
            onChange={() => handleToggle("analytics")}
          />
        </div>
        <div className="flex items-center justify-between border !p-3 rounded-lg">
          <span>Marketing Cookies (Property Promotions)</span>
          <input
            type="checkbox"
            checked={cookies.marketing}
            onChange={() => handleToggle("marketing")}
          />
        </div>
        <div className="flex items-center justify-between border !p-3 rounded-lg">
          <span>Property Preference Cookies</span>
          <input
            type="checkbox"
            checked={cookies.property}
            onChange={() => handleToggle("property")}
          />
        </div>
      </div>

      <button
        onClick={handleSave}
        className="!mt-6 !px-6 !py-2 bg-black !text-white rounded-lg !hover:bg-gray-800"
      >
        Save Preferences
      </button>
    </div>
  );
};

export default CookieSettings;
