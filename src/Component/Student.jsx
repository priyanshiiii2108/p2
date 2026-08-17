function Student({ name, rollNo, course, year }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-center">
        <div className="w-24 h-24 mx-auto rounded-full bg-white flex items-center justify-center shadow-lg">
          <span className="text-3xl font-bold text-blue-600">
            {name.charAt(0)}
          </span>
        </div>

        <h2 className="text-2xl font-bold text-white mt-4">
          {name}
        </h2>

        <p className="text-blue-100 mt-1">
          Student Profile
        </p>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
          <span className="font-semibold text-gray-600">
            Roll Number
          </span>
          <span className="text-gray-800 font-medium">
            {rollNo}
          </span>
        </div>

        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
          <span className="font-semibold text-gray-600">
            Course
          </span>
          <span className="text-gray-800 font-medium text-right">
            {course}
          </span>
        </div>

        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
          <span className="font-semibold text-gray-600">
            Year
          </span>
          <span className="text-gray-800 font-medium">
            {year}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Student;