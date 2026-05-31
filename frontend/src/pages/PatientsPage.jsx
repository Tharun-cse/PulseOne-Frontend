const patients = [
  {
    id: 1,
    name: "John Smith",
    age: 52,
    condition: "Hypertension",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    age: 37,
    condition: "Diabetes",
  },
  {
    id: 3,
    name: "Michael Lee",
    age: 45,
    condition: "Back Pain",
  },
];

export default function PatientsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">
        Patients
      </h1>

      <div className="mt-6 space-y-4">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className="bg-white p-6 rounded-2xl border"
          >
            <h3 className="font-semibold">
              {patient.name}
            </h3>

            <p>
              Age: {patient.age}
            </p>

            <p>
              Condition: {patient.condition}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}