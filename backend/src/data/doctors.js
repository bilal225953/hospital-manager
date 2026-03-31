export let doctors = [
  { id: 1, name: "Dr. Sarah Lee", specialty: "Cardiology" },
  { id: 2, name: "Dr. Amir Khan", specialty: "Pediatrics" }
];

export function getNextDoctorId() {
  if (doctors.length === 0) return 1;
  return Math.max(...doctors.map((doctor) => doctor.id)) + 1;
}