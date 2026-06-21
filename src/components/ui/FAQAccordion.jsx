import { useState } from "react";

const FAQAccordion = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 border border-gray-200 rounded-2xl overflow-hidden">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const isLastRow =
          index >= faqs.length - (faqs.length % 2 === 0 ? 2 : 1);
        const isRightCol = index % 2 !== 0;

        return (
          <div
            key={index}
            className={`
              ${!isLastRow ? "border-b border-gray-200" : ""}
              ${!isRightCol ? "md:border-r border-gray-200" : ""}
            `}
          >
            <button
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              className={`w-full text-left px-6 py-5 flex items-start justify-between gap-4 transition duration-200
                ${isOpen ? "bg-blue-50" : "bg-white hover:bg-gray-50"}
              `}
            >
              <span
                className={`text-sm font-semibold leading-snug ${
                  isOpen ? "text-blue-600" : "text-gray-900"
                }`}
              >
                {faq.question}
              </span>
              <div
                className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 transition duration-300
                  ${isOpen ? "bg-blue-600" : "bg-gray-100"}
                `}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={isOpen ? "#fff" : "#6B7280"}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-300 ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? "max-h-60" : "max-h-0"
              }`}
            >
              <p className="px-6 pb-5 text-sm text-gray-500 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FAQAccordion;
