function DashboardCard({
  title,
  value,
  color,
  icon,
}) {
  return (
    <div
      className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-5 lg:p-6 border-l-4 sm:border-l-8 hover:scale-[1.02] transition-all duration-300"
      style={{
        borderLeftColor: color,
      }}
    >
      <div className="flex items-center justify-between gap-4">

        {/* Left Content */}
        <div className="flex-1 min-w-0">

          <p className="text-xs sm:text-sm text-gray-500 font-medium truncate">
            {title}
          </p>

          <h2
            className="text-2xl sm:text-3xl lg:text-5xl font-bold mt-2 sm:mt-3 break-words"
            style={{
              color,
            }}
          >
            {value}
          </h2>

        </div>

        {/* Icon */}
        <div
          className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full flex justify-center items-center text-xl sm:text-2xl lg:text-3xl shrink-0"
          style={{
            background: `${color}20`,
          }}
        >
          {icon}
        </div>

      </div>

      {/* Progress Bar */}
      <div className="mt-4 sm:mt-6">

        <div className="h-1.5 sm:h-2 rounded-full bg-gray-200">

          <div
            className="h-1.5 sm:h-2 rounded-full"
            style={{
              width: "100%",
              background: color,
            }}
          ></div>

        </div>

      </div>

    </div>
  );
}

export default DashboardCard;