const ContactInfoCard = ({ icon, title, children, iconBg }) => {
  return (
    <div className="flex items-start gap-4 bg-white border border-gray-200 rounded-2xl p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-default">
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${iconBg}`}
        aria-hidden="true"
      >
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-1">{title}</h4>
        <div className="text-sm text-gray-500 leading-relaxed">{children}</div>
      </div>
    </div>
  );
};

export default ContactInfoCard;
