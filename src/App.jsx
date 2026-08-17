import Student from "./Component/Student";

function App() {
  const student = {
    name: "Rahul Sharma",
    rollNo: "101",
    course: "B.Tech Computer Science",
    year: "3rd Year",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">
            Student Information
          </h1>
          <p className="text-gray-600 mt-2">
            React Props and Component Communication
          </p>
        </div>

        <Student
          name={student.name}
          rollNo={student.rollNo}
          course={student.course}
          year={student.year}
        />
      </div>
    </div>
  );
}

export default App;