first_names = [
    "Aarav", "Vivaan", "Aditya", "Vihaan", "Arjun", "Sai", "Reyansh",
    "Krishna", "Ishaan", "Shaurya", "Atharv", "Advik", "Pranav",
    "Ananya", "Pari", "Diya", "Myra", "Sara", "Anika", "Navya",
    "Kiara", "Ira", "Riya", "Nisha", "Tara",
]
last_names = [
    "Sharma", "Verma", "Iyer", "Mehta", "Patel",
    "Kapoor", "Singh", "Khanna", "Reddy", "Nair",
]

ADMIN = {
    "user_id": "ADM-001",
    "password": "admin@123",
    "name": "Aarav Mehta",
    "email": "aarav.mehta@nexora.io",
    "role": "admin",
    "department": "Plant Administration",
}

EMPLOYEES = []
for i in range(25):
    fn = first_names[(i * 7 + 3) % len(first_names)]
    ln = last_names[(i * 11 + 1) % len(last_names)]
    EMPLOYEES.append({
        "user_id": f"EMP-{1000 + i + 1}",
        "password": "emp@123",
        "name": f"{fn} {ln}",
        "email": f"{fn.lower()}.{ln.lower()}@nexora.io",
        "role": "employee",
        "department": f"Dept-{(i % 8) + 1}",
    })
