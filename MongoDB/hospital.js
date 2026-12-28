// Database created
use Hospital

// Insert one Patient record
db.patients.insertOne({
    patient_id: "P001",
    name: "Ravi Sharma",
    age: 45,
    gender: "Male",
    contact: "9876543210",
    address: "Pune, MH",
    medical_history: ["Diabetes", "Hypertension"]
});

// Insert one Doctor record
db.doctors.insertOne({
    doctor_id: "D001",
    name: "Dr. Meera Joshi",
    specialization: "Cardiology",
    contact: "9123456780",
    schedule: [
        { day: "Monday", time: "10:00-14:00" },
        { day: "Wednesday", time: "12:00-16:00" }
    ]
});

// Insert one Appointment record
db.appointments.insertOne({
    appointment_id: "A001",
    patient_id: "P001",
    doctor_id: "D001",
    date: "2026-10-12",
    status: "Confirmed"
});

// Insert one Billing record
db.billing.insertOne({
    bill_id: "B001",
    patient_id: "P001",
    amount: 2500,
    date: "2026-10-12",
    services: ["Consultation", "Blood Test"],
    payment_status: "Paid"
});

// Insert multiple patient records
db.patients.insertMany([
    {
        patient_id: "P002",
        name: "Ravindra Joshi",
        age: 57,
        gender: "Male",
        contact: "9832991710",
        address: "Pune, MH",
        medical_history: ["Joint pain"]
    },
    {
        patient_id: "P003",
        name: "Anita Kulkarni",
        age: 30,
        gender: "Female",
        contact: "9988776655",
        address: "Mumbai, MH",
        medical_history: ["Asthma"]
    },
    {
        patient_id: "P004",
        name: "Suresh Patil",
        age: 52,
        gender: "Male",
        contact: "9123456789",
        address: "Nagpur, MH",
        medical_history: ["Cardiac Issues"]
    },
    {
        patient_id: "P005",
        name: "Meera Desai",
        age: 28,
        gender: "Female",
        contact: "9012345678",
        address: "Delhi",
        medical_history: ["Thyroid"]
    },
    {
        patient_id: "P006",
        name: "Arjun Mehta",
        age: 36,
        gender: "Male",
        contact: "8899001122",
        address: "Bangalore",
        medical_history: ["Migraine"]
    },
    {
        patient_id: "P007",
        name: "Priya Nair",
        age: 40,
        gender: "Female",
        contact: "7766554433",
        address: "Chennai",
        medical_history: ["Arthritis"]
    },
    {
        patient_id: "P008",
        name: "Kiran More",
        age: 22,
        gender: "Male",
        contact: "6655443322",
        address: "Pune, MH",
        medical_history: ["None"]
    },
    {
        patient_id: "P009",
        name: "Sneha Joshi",
        age: 33,
        gender: "Female",
        contact: "7788990011",
        address: "Hyderabad",
        medical_history: ["Anemia"]
    },
    {
        patient_id: "P010",
        name: "Vikas Pawar",
        age: 50,
        gender: "Male",
        contact: "9900112233",
        address: "Aurangabad",
        medical_history: ["Kidney Stones"]
    }
]);

// Insert multiple Doctor records
db.doctors.insertMany([
    {
        doctor_id: "D002",
        name: "Dr. Rasika Deshpande",
        specialization: "Dentist",
        contact: "8237827369",
        schedule: [
            { day: "Monday", time: "10:00-14:00" },
            { day: "Wednesday", time: "12:00-16:00" }
        ]
    },
    {
        doctor_id: "D006",
        name: "Dr. Arjun Kapoor",
        specialization: "Neurology",
        contact: "9988123456",
        schedule: [
            { day: "Tuesday", time: "09:00-13:00" },
            { day: "Thursday", time: "14:00-18:00" }
        ]
    },
    {
        doctor_id: "D003",
        name: "Dr. Kavya Iyer",
        specialization: "Gynecology",
        contact: "8877665544",
        schedule: [
            { day: "Monday", time: "11:00-15:00" },
            { day: "Friday", time: "10:00-14:00" }
        ]
    },
    {
        doctor_id: "D004",
        name: "Dr. Sameer Khan",
        specialization: "Orthopedics",
        contact: "7766554433",
        schedule: [
            { day: "Wednesday", time: "09:00-13:00" },
            { day: "Saturday", time: "15:00-19:00" }
        ]
    },
    {
        doctor_id: "D005",
        name: "Dr. Ritu Kulkarni",
        specialization: "Dermatology",
        contact: "6655443322",
        schedule: [
            { day: "Tuesday", time: "10:00-14:00" },
            { day: "Thursday", time: "12:00-16:00" }
        ]
    }
]);

// Display all Doctor records
db.doctors.find()

// Insert multiple Appointment records
db.appointments.insertMany([
    {
        appointment_id: "A002",
        patient_id: "P002",
        doctor_id: "D001",
        date: "2026-10-12",
        status: "Confirmed"
    },
    {
        appointment_id: "A003",
        patient_id: "P003",
        doctor_id: "D002",
        date: "2026-10-13",
        status: "Completed"
    },
    {
        appointment_id: "A004",
        patient_id: "P005",
        doctor_id: "D003",
        date: "2026-10-14",
        status: "Confirmed"
    },
    {
        appointment_id: "A005",
        patient_id: "P007",
        doctor_id: "D004",
        date: "2026-10-15",
        status: "Cancelled"
    }
]);

// Insert multiple Billing records
db.billing.insertMany([
    {
        bill_id: "B002",
        patient_id: "P002",
        amount: 2500,
        date: "2026-10-12",
        services: ["Consultation", "Blood Test"],
        payment_status: "Paid"
    },
    {
        bill_id: "B003",
        patient_id: "P003",
        amount: 4000,
        date: "2026-10-13",
        services: ["MRI Scan", "Consultation"],
        payment_status: "Paid"
    },
    {
        bill_id: "B004",
        patient_id: "P006",
        amount: 1500,
        date: "2026-10-14",
        services: ["Consultation"],
        payment_status: "Unpaid"
    },
    {
        bill_id: "B005",
        patient_id: "P007",
        amount: 2000,
        date: "2026-10-15",
        services: ["X-Ray", "Consultation"],
        payment_status: "Refunded"
    }
]);

// Update Patient contact number
db.patients.updateOne(
    { patient_id: "P003" },
    { $set: { contact: "9998887776" } }
);

// Update Doctor schedule
db.doctors.updateOne(
    { doctor_id: "D003" },
    { $set: { "schedule.0.time": "12:00-16:00" } }
);

// Delete one Patient record
db.patients.deleteOne({
    patient_id: "P010"
});

// Find patients older than 40
db.patients.find({
    age: { $gt: 40 }
});

// Find patients older than 30 whose name starts with 'A'
db.patients.find({ $where: "this.age > 30 && this.name.startsWith('A')" })

// Find appointment status
db.appointments.find({ status: { $type: "string" } })

