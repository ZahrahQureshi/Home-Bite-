const cooksData = [
            {
                "name": "Meena Devi",
                "location": "PCMC Pune",
                "verified": true,
                "profileImage": "/images/meena.jpg",
                "hygieneScore": 91,
                "phone": "+91 98765 43210",
                "address": "Sector 15, Nigdi, PCMC, Pune - 411044",
                "meals": {
                    "Veg": [
                        {"name": "Aloo Palak", "price": 80, "portion": "1 serving", "calories": 250},
                        {"name": "Paneer Bhurji", "price": 110, "portion": "1 serving", "calories": 300}
                    ],
                    "Non-Veg": [
                        {"name": "Chicken Curry", "price": 150, "portion": "1 serving", "calories": 450}
                    ],
                    "Rice Box": [
                        {"name": "Vegetable Biryani", "price": 120, "portion": "1 box", "calories": 350}
                    ],
                    "Chapati Box": [
                        {"name": "3 Chapati + Dal", "price": 60, "portion": "1 box", "calories": 300}
                    ],
                    "Khichdi": [
                        {"name": "Moong Khichdi", "price": 80, "portion": "1 serving", "calories": 220}
                    ],
                    "Sweets": [
                        {"name": "Ladoo", "price": 20, "portion": "1 piece", "calories": 100}
                    ],
                    "Extras": [
                        {"name": "Papad", "price": 5, "portion": "1 piece", "calories": 50},
                        {"name": "Salad", "price": 15, "portion": "1 serving", "calories": 30}
                    ]
                },
                "createdAt": "2025-10-05T10:25:00Z"
            },
            {
                "name": "Kavita Bai",
                "location": "PCMC Pune",
                "verified": true,
                "profileImage": "/images/kavita.jpg",
                "hygieneScore": 94,
                "phone": "+91 98765 43211",
                "address": "Sector 21, Akurdi, PCMC, Pune - 411035",
                "meals": {
                    "Veg": [
                        {"name": "Mixed Veg Sabzi", "price": 80, "portion": "1 serving", "calories": 250},
                        {"name": "Paneer Masala", "price": 120, "portion": "1 serving", "calories": 350}
                    ],
                    "Non-Veg": [
                        {"name": "Egg Curry", "price": 90, "portion": "1 serving", "calories": 250},
                        {"name": "Chicken Masala", "price": 150, "portion": "1 serving", "calories": 450}
                    ],
                    "Rice Box": [
                        {"name": "Veg Pulao", "price": 100, "portion": "1 box", "calories": 300}
                    ],
                    "Chapati Box": [
                        {"name": "2 Chapati + Sabzi", "price": 50, "portion": "1 box", "calories": 250}
                    ],
                    "Khichdi": [
                        {"name": "Masala Khichdi", "price": 90, "portion": "1 serving", "calories": 250}
                    ],
                    "Sweets": [
                        {"name": "Barfi", "price": 25, "portion": "1 piece", "calories": 120}
                    ],
                    "Extras": [
                        {"name": "Papad", "price": 5, "portion": "1 piece", "calories": 50}
                    ]
                },
                "createdAt": "2025-10-05T10:30:00Z"
            },
            {
                "name": "Radha Bai",
                "location": "Aundh Pune",
                "verified": true,
                "profileImage": "/images/radha_bai.jpg",
                "hygieneScore": 94,
                "phone": "+91 98765 43212",
                "address": "Aundh Road, Near Dmart, Aundh, Pune - 411007",
                "meals": {
                    "Veg": [
                        {"name": "Paneer Masala", "price": 120, "portion": "1 serving", "calories": 350},
                        {"name": "Aloo Gobi", "price": 70, "portion": "1 serving", "calories": 220},
                        {"name": "Mix Veg Curry", "price": 80, "portion": "1 serving", "calories": 250},
                        {"name": "Palak Paneer", "price": 110, "portion": "1 serving", "calories": 300}
                    ],
                    "Non-Veg": [
                        {"name": "Chicken Curry", "price": 150, "portion": "1 serving", "calories": 450},
                        {"name": "Egg Bhurji", "price": 90, "portion": "1 serving", "calories": 250},
                        {"name": "Mutton Keema", "price": 180, "portion": "1 serving", "calories": 500}
                    ],
                    "Rice Box": [
                        {"name": "Veg Pulao", "price": 100, "portion": "1 box", "calories": 300},
                        {"name": "Jeera Rice + Dal", "price": 95, "portion": "1 box", "calories": 280},
                        {"name": "Fried Rice", "price": 90, "portion": "1 box", "calories": 320}
                    ],
                    "Chapati Box": [
                        {"name": "2 Chapati + Sabzi", "price": 50, "portion": "1 box", "calories": 250},
                        {"name": "3 Chapati + Dal", "price": 60, "portion": "1 box", "calories": 300}
                    ],
                    "Khichdi": [
                        {"name": "Moong Khichdi", "price": 80, "portion": "1 serving", "calories": 220},
                        {"name": "Masala Khichdi", "price": 90, "portion": "1 serving", "calories": 250}
                    ],
                    "Sweets": [
                        {"name": "Gulab Jamun", "price": 30, "portion": "2 pieces", "calories": 200},
                        {"name": "Ladoo", "price": 20, "portion": "1 piece", "calories": 100}
                    ],
                    "Extras": [
                        {"name": "Papad", "price": 5, "portion": "1 piece", "calories": 50},
                        {"name": "Salad", "price": 15, "portion": "1 serving", "calories": 30}
                    ]
                },
                "createdAt": "2025-10-05T11:00:00Z"
            },
            {
                "name": "Shanti Aunty",
                "location": "Aundh Pune",
                "verified": true,
                "profileImage": "/images/shanti_aunty.jpg",
                "hygieneScore": 92,
                "phone": "+91 98765 43213",
                "address": "Bopodi, Near Army Area, Aundh, Pune - 411020",
                "meals": {
                    "Veg": [
                        {"name": "Aloo Matar", "price": 80, "portion": "1 serving", "calories": 250},
                        {"name": "Baingan Bharta", "price": 85, "portion": "1 serving", "calories": 260},
                        {"name": "Chole", "price": 90, "portion": "1 serving", "calories": 300}
                    ],
                    "Non-Veg": [
                        {"name": "Chicken Masala", "price": 150, "portion": "1 serving", "calories": 450},
                        {"name": "Egg Curry", "price": 90, "portion": "1 serving", "calories": 250}
                    ],
                    "Rice Box": [
                        {"name": "Veg Biryani", "price": 120, "portion": "1 box", "calories": 350},
                        {"name": "Tomato Rice", "price": 100, "portion": "1 box", "calories": 300}
                    ],
                    "Chapati Box": [
                        {"name": "2 Chapati + Sabzi", "price": 50, "portion": "1 box", "calories": 250}
                    ],
                    "Khichdi": [
                        {"name": "Vegetable Khichdi", "price": 80, "portion": "1 serving", "calories": 220}
                    ],
                    "Sweets": [
                        {"name": "Rasgulla", "price": 30, "portion": "2 pieces", "calories": 180}
                    ],
                    "Extras": [
                        {"name": "Pickle", "price": 10, "portion": "1 small jar", "calories": 20},
                        {"name": "Curd", "price": 20, "portion": "100ml", "calories": 60}
                    ]
                },
                "createdAt": "2025-10-05T11:05:00Z"
            },
            {
                "name": "Kamala Devi",
                "location": "Aundh Pune",
                "verified": true,
                "profileImage": "/images/kamala.jpg",
                "hygieneScore": 91,
                "phone": "+91 98765 43214",
                "address": "Sangvi, Near Chatrapati Chowk, Aundh, Pune - 411027",
                "meals": {
                    "Veg": [
                        {"name": "Paneer Bhurji", "price": 110, "portion": "1 serving", "calories": 300},
                        {"name": "Mix Veg Sabzi", "price": 80, "portion": "1 serving", "calories": 250},
                        {"name": "Palak Paneer", "price": 110, "portion": "1 serving", "calories": 300}
                    ],
                    "Non-Veg": [
                        {"name": "Mutton Curry", "price": 180, "portion": "1 serving", "calories": 500},
                        {"name": "Egg Bhurji", "price": 90, "portion": "1 serving", "calories": 250}
                    ],
                    "Rice Box": [
                        {"name": "Jeera Rice + Dal", "price": 95, "portion": "1 box", "calories": 280},
                        {"name": "Veg Fried Rice", "price": 90, "portion": "1 box", "calories": 320}
                    ],
                    "Chapati Box": [
                        {"name": "3 Chapati + Sabzi", "price": 60, "portion": "1 box", "calories": 300}
                    ],
                    "Khichdi": [
                        {"name": "Moong Khichdi", "price": 80, "portion": "1 serving", "calories": 220}
                    ],
                    "Sweets": [
                        {"name": "Ladoo", "price": 20, "portion": "1 piece", "calories": 100},
                        {"name": "Barfi", "price": 25, "portion": "1 piece", "calories": 120}
                    ],
                    "Extras": [
                        {"name": "Papad", "price": 5, "portion": "1 piece", "calories": 50},
                        {"name": "Salad", "price": 15, "portion": "1 serving", "calories": 30}
                    ]
                },
                "createdAt": "2025-10-05T11:10:00Z"
            },
            {
                "name": "Geeta Bai",
                "location": "Aundh Pune",
                "verified": true,
                "profileImage": "/images/geeta.jpg",
                "hygieneScore": 93,
                "phone": "+91 98765 43215",
                "address": "Ravet, Near Bhakti-Shakti Chowk, Aundh, Pune - 412101",
                "meals": {
                    "Veg": [
                        {"name": "Aloo Gobi", "price": 70, "portion": "1 serving", "calories": 220},
                        {"name": "Bhindi Masala", "price": 80, "portion": "1 serving", "calories": 250},
                        {"name": "Paneer Butter Masala", "price": 120, "portion": "1 serving", "calories": 350}
                    ],
                    "Non-Veg": [
                        {"name": "Chicken Curry", "price": 150, "portion": "1 serving", "calories": 450}
                    ],
                    "Rice Box": [
                        {"name": "Veg Pulao", "price": 100, "portion": "1 box", "calories": 300},
                        {"name": "Fried Rice", "price": 90, "portion": "1 box", "calories": 320}
                    ],
                    "Chapati Box": [
                        {"name": "2 Chapati + Dal", "price": 50, "portion": "1 box", "calories": 250}
                    ],
                    "Khichdi": [
                        {"name": "Masala Khichdi", "price": 90, "portion": "1 serving", "calories": 250}
                    ],
                    "Sweets": [
                        {"name": "Gulab Jamun", "price": 30, "portion": "2 pieces", "calories": 200}
                    ],
                    "Extras": [
                        {"name": "Pickle", "price": 10, "portion": "1 small jar", "calories": 20}
                    ]
                },
                "createdAt": "2025-10-05T11:15:00Z"
            },
            {
                "name": "Seema Aunty",
                "location": "Aundh Pune",
                "verified": true,
                "profileImage": "/images/seema.jpg",
                "hygieneScore": 90,
                "phone": "+91 98765 43216",
                "address": "Wakad, Near Hinjewadi, Aundh, Pune - 411057",
                "meals": {
                    "Veg": [
                        {"name": "Mix Veg Curry", "price": 80, "portion": "1 serving", "calories": 250},
                        {"name": "Paneer Tikka Masala", "price": 120, "portion": "1 serving", "calories": 350}
                    ],
                    "Non-Veg": [
                        {"name": "Egg Curry", "price": 90, "portion": "1 serving", "calories": 250},
                        {"name": "Chicken Fry", "price": 150, "portion": "1 serving", "calories": 400}
                    ],
                    "Rice Box": [
                        {"name": "Tomato Rice", "price": 100, "portion": "1 box", "calories": 300}
                    ],
                    "Chapati Box": [
                        {"name": "3 Chapati + Sabzi", "price": 60, "portion": "1 box", "calories": 300}
                    ],
                    "Khichdi": [
                        {"name": "Vegetable Khichdi", "price": 80, "portion": "1 serving", "calories": 220}
                    ],
                    "Sweets": [
                        {"name": "Ladoo", "price": 20, "portion": "1 piece", "calories": 100}
                    ],
                    "Extras": [
                        {"name": "Papad", "price": 5, "portion": "1 piece", "calories": 50},
                        {"name": "Salad", "price": 15, "portion": "1 serving", "calories": 30}
                    ]
                },
                "createdAt": "2025-10-05T11:20:00Z"
            },
            {
                "name": "Sunita Bai",
                "location": "Aundh Pune",
                "verified": true,
                "profileImage": "/images/sunita.jpg",
                "hygieneScore": 92,
                "phone": "+91 98765 43217",
                "address": "Baner, Near Balewadi, Aundh, Pune - 411045",
                "meals": {
                    "Veg": [
                        {"name": "Aloo Palak", "price": 80, "portion": "1 serving", "calories": 250},
                        {"name": "Paneer Bhurji", "price": 110, "portion": "1 serving", "calories": 300}
                    ],
                    "Non-Veg": [
                        {"name": "Mutton Curry", "price": 180, "portion": "1 serving", "calories": 500},
                        {"name": "Chicken Masala", "price": 150, "portion": "1 serving", "calories": 450}
                    ],
                    "Rice Box": [
                        {"name": "Veg Biryani", "price": 120, "portion": "1 box", "calories": 350}
                    ],
                    "Chapati Box": [
                        {"name": "2 Chapati + Sabzi", "price": 50, "portion": "1 box", "calories": 250}
                    ],
                    "Khichdi": [
                        {"name": "Masala Khichdi", "price": 90, "portion": "1 serving", "calories": 250}
                    ],
                    "Sweets": [
                        {"name": "Barfi", "price": 25, "portion": "1 piece", "calories": 120}
                    ],
                    "Extras": [
                        {"name": "Papad", "price": 5, "portion": "1 piece", "calories": 50}
                    ]
                },
                "createdAt": "2025-10-05T11:25:00Z"
            },
            {
                "name": "Laxmi Devi",
                "location": "Kothrud Pune",
                "verified": true,
                "profileImage": "/images/laxmi.jpg",
                "hygieneScore": 95,
                "phone": "+91 98765 43218",
                "address": "Kothrud Depot, Near Karishma Society, Kothrud, Pune - 411038",
                "meals": {
                    "Veg": [
                        {"name": "Paneer Butter Masala", "price": 120, "portion": "1 serving", "calories": 350},
                        {"name": "Aloo Gobi", "price": 70, "portion": "1 serving", "calories": 220},
                        {"name": "Mix Veg Curry", "price": 80, "portion": "1 serving", "calories": 250}
                    ],
                    "Non-Veg": [
                        {"name": "Chicken Curry", "price": 150, "portion": "1 serving", "calories": 450},
                        {"name": "Egg Bhurji", "price": 90, "portion": "1 serving", "calories": 250},
                        {"name": "Mutton Keema", "price": 180, "portion": "1 serving", "calories": 500}
                    ],
                    "Rice Box": [
                        {"name": "Veg Pulao", "price": 100, "portion": "1 box", "calories": 300},
                        {"name": "Jeera Rice + Dal", "price": 95, "portion": "1 box", "calories": 280}
                    ],
                    "Chapati Box": [
                        {"name": "2 Chapati + Sabzi", "price": 50, "portion": "1 box", "calories": 250},
                        {"name": "3 Chapati + Dal", "price": 60, "portion": "1 box", "calories": 300}
                    ],
                    "Khichdi": [
                        {"name": "Moong Khichdi", "price": 80, "portion": "1 serving", "calories": 220},
                        {"name": "Masala Khichdi", "price": 90, "portion": "1 serving", "calories": 250}
                    ],
                    "Sweets": [
                        {"name": "Gulab Jamun", "price": 30, "portion": "2 pieces", "calories": 200},
                        {"name": "Ladoo", "price": 20, "portion": "1 piece", "calories": 100}
                    ],
                    "Extras": [
                        {"name": "Papad", "price": 5, "portion": "1 piece", "calories": 50},
                        {"name": "Salad", "price": 15, "portion": "1 serving", "calories": 30}
                    ]
                },
                "createdAt": "2025-10-05T12:00:00Z"
            },
            {
                "name": "Sangeeta Bai",
                "location": "Kothrud Pune",
                "verified": true,
                "profileImage": "/images/sangeeta.jpg",
                "hygieneScore": 92,
                "phone": "+91 98765 43219",
                "address": "Paud Road, Near Chandani Chowk, Kothrud, Pune - 411038",
                "meals": {
                    "Veg": [
                        {"name": "Aloo Matar", "price": 80, "portion": "1 serving", "calories": 250},
                        {"name": "Baingan Bharta", "price": 85, "portion": "1 serving", "calories": 260},
                        {"name": "Chole", "price": 90, "portion": "1 serving", "calories": 300}
                    ],
                    "Non-Veg": [
                        {"name": "Chicken Masala", "price": 150, "portion": "1 serving", "calories": 450},
                        {"name": "Egg Curry", "price": 90, "portion": "1 serving", "calories": 250}
                    ],
                    "Rice Box": [
                        {"name": "Veg Biryani", "price": 120, "portion": "1 box", "calories": 350},
                        {"name": "Tomato Rice", "price": 100, "portion": "1 box", "calories": 300}
                    ],
                    "Chapati Box": [
                        {"name": "2 Chapati + Sabzi", "price": 50, "portion": "1 box", "calories": 250}
                    ],
                    "Khichdi": [
                        {"name": "Vegetable Khichdi", "price": 80, "portion": "1 serving", "calories": 220}
                    ],
                    "Sweets": [
                        {"name": "Rasgulla", "price": 30, "portion": "2 pieces", "calories": 180}
                    ],
                    "Extras": [
                        {"name": "Pickle", "price": 10, "portion": "1 small jar", "calories": 20},
                        {"name": "Curd", "price": 20, "portion": "100ml", "calories": 60}
                    ]
                },
                "createdAt": "2025-10-05T12:05:00Z"
            },
            {
                "name": "Jyoti Bai",
                "location": "Kothrud Pune",
                "verified": true,
                "profileImage": "/images/jyoti.jpg",
                "hygieneScore": 91,
                "phone": "+91 98765 43220",
                "address": "Karve Nagar, Near NDA Road, Kothrud, Pune - 411052",
                "meals": {
                    "Veg": [
                        {"name": "Paneer Bhurji", "price": 110, "portion": "1 serving", "calories": 300},
                        {"name": "Mix Veg Sabzi", "price": 80, "portion": "1 serving", "calories": 250}
                    ],
                    "Non-Veg": [
                        {"name": "Mutton Curry", "price": 180, "portion": "1 serving", "calories": 500},
                        {"name": "Egg Bhurji", "price": 90, "portion": "1 serving", "calories": 250}
                    ],
                    "Rice Box": [
                        {"name": "Jeera Rice + Dal", "price": 95, "portion": "1 box", "calories": 280}
                    ],
                    "Chapati Box": [
                        {"name": "3 Chapati + Sabzi", "price": 60, "portion": "1 box", "calories": 300}
                    ],
                    "Khichdi": [
                        {"name": "Moong Khichdi", "price": 80, "portion": "1 serving", "calories": 220}
                    ],
                    "Sweets": [
                        {"name": "Ladoo", "price": 20, "portion": "1 piece", "calories": 100},
                        {"name": "Barfi", "price": 25, "portion": "1 piece", "calories": 120}
                    ],
                    "Extras": [
                        {"name": "Papad", "price": 5, "portion": "1 piece", "calories": 50},
                        {"name": "Salad", "price": 15, "portion": "1 serving", "calories": 30}
                    ]
                },
                "createdAt": "2025-10-05T12:10:00Z"
            },
            {
                "name": "Anita Devi",
                "location": "Kothrud Pune",
                "verified": true,
                "profileImage": "/images/anita.jpg",
                "hygieneScore": 93,
                "phone": "+91 98765 43221",
                "address": "Sutarwadi, Near Jagtap Dairy, Kothrud, Pune - 411046",
                "meals": {
                    "Veg": [
                        {"name": "Aloo Gobi", "price": 70, "portion": "1 serving", "calories": 220},
                        {"name": "Bhindi Masala", "price": 80, "portion": "1 serving", "calories": 250}
                    ],
                    "Non-Veg": [
                        {"name": "Chicken Curry", "price": 150, "portion": "1 serving", "calories": 450}
                    ],
                    "Rice Box": [
                        {"name": "Veg Pulao", "price": 100, "portion": "1 box", "calories": 300},
                        {"name": "Fried Rice", "price": 90, "portion": "1 box", "calories": 320}
                    ],
                    "Chapati Box": [
                        {"name": "2 Chapati + Dal", "price": 50, "portion": "1 box", "calories": 250}
                    ],
                    "Khichdi": [
                        {"name": "Masala Khichdi", "price": 90, "portion": "1 serving", "calories": 250}
                    ],
                    "Sweets": [
                        {"name": "Gulab Jamun", "price": 30, "portion": "2 pieces", "calories": 200}
                    ],
                    "Extras": [
                        {"name": "Pickle", "price": 10, "portion": "1 small jar", "calories": 20}
                    ]
                },
                "createdAt": "2025-10-05T12:15:00Z"
            },
            {
                "name": "Rekha Bai",
                "location": "Kothrud Pune",
                "verified": true,
                "profileImage": "/images/rekha.jpg",
                "hygieneScore": 90,
                "phone": "+91 98765 43222",
                "address": "Gokhale Nagar, Near Model Colony, Kothrud, Pune - 411016",
                "meals": {
                    "Veg": [
                        {"name": "Mix Veg Curry", "price": 80, "portion": "1 serving", "calories": 250},
                        {"name": "Paneer Tikka Masala", "price": 120, "portion": "1 serving", "calories": 350}
                    ],
                    "Non-Veg": [
                        {"name": "Egg Curry", "price": 90, "portion": "1 serving", "calories": 250},
                        {"name": "Chicken Fry", "price": 150, "portion": "1 serving", "calories": 400}
                    ],
                    "Rice Box": [
                        {"name": "Tomato Rice", "price": 100, "portion": "1 box", "calories": 300}
                    ],
                    "Chapati Box": [
                        {"name": "3 Chapati + Sabzi", "price": 60, "portion": "1 box", "calories": 300}
                    ],
                    "Khichdi": [
                        {"name": "Vegetable Khichdi", "price": 80, "portion": "1 serving", "calories": 220}
                    ],
                    "Sweets": [
                        {"name": "Ladoo", "price": 20, "portion": "1 piece", "calories": 100}
                    ],
                    "Extras": [
                        {"name": "Papad", "price": 5, "portion": "1 piece", "calories": 50},
                        {"name": "Salad", "price": 15, "portion": "1 serving", "calories": 30}
                    ]
                },
                "createdAt": "2025-10-05T12:20:00Z"
            },
            {
                "name": "Vandana Bai",
                "location": "Kothrud Pune",
                "verified": true,
                "profileImage": "/images/vandana.jpg",
                "hygieneScore": 92,
                "phone": "+91 98765 43223",
                "address": "Deccan Gymkhana, Near Fergusson College, Kothrud, Pune - 411004",
                "meals": {
                    "Veg": [
                        {"name": "Aloo Palak", "price": 80, "portion": "1 serving", "calories": 250},
                        {"name": "Paneer Bhurji", "price": 110, "portion": "1 serving", "calories": 300}
                    ],
                    "Non-Veg": [
                        {"name": "Mutton Curry", "price": 180, "portion": "1 serving", "calories": 500},
                        {"name": "Chicken Masala", "price": 150, "portion": "1 serving", "calories": 450}
                    ],
                    "Rice Box": [
                        {"name": "Veg Biryani", "price": 120, "portion": "1 box", "calories": 350}
                    ],
                    "Chapati Box": [
                        {"name": "2 Chapati + Sabzi", "price": 50, "portion": "1 box", "calories": 250}
                    ],
                    "Khichdi": [
                        {"name": "Masala Khichdi", "price": 90, "portion": "1 serving", "calories": 250}
                    ],
                    "Sweets": [
                        {"name": "Barfi", "price": 25, "portion": "1 piece", "calories": 120}
                    ],
                    "Extras": [
                        {"name": "Papad", "price": 5, "portion": "1 piece", "calories": 50}
                    ]
                },
                "createdAt": "2025-10-05T12:25:00Z"
            }
        ];

        // Global variables
        let currentCook = null;
        let cart = [];
        let currentCategory = 'Veg';
        let selectedDeliveryOption = null;

        // Page navigation
        function showPage(pageName) {
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById(pageName + '-page').classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });

            if (pageName === 'cooks') {
                loadCooks();
            }
        }

        // Load cooks
        function loadCooks() {
            const cooksContainer = document.getElementById('cooks-container');
            cooksContainer.innerHTML = '';

            cooksData.forEach(cook => {
                const cookCard = document.createElement('div');
                cookCard.className = 'cook-card';
                cookCard.onclick = () => showCookMenu(cook);

                cookCard.innerHTML = `
                    <div class="cook-icon">👩‍🍳</div>
                    <h3 class="cook-name">${cook.name} <span class="verified">✓</span></h3>
                    <p class="cook-location">📍 ${cook.location}</p>
                    <p class="cook-specialty">Hygiene Score: ${cook.hygieneScore}%</p>
                    <button class="btn-view-menu">View Menu</button>
                `;

                cooksContainer.appendChild(cookCard);
            });
        }

        // Show cook menu
        function showCookMenu(cook) {
            currentCook = cook;
            document.getElementById('menu-cook-name').textContent = `${cook.name}'s Menu`;
            
            // Load categories
            const categoriesContainer = document.getElementById('menu-categories');
            categoriesContainer.innerHTML = '';
            
            Object.keys(cook.meals).forEach(category => {
                const categoryBtn = document.createElement('button');
                categoryBtn.className = `category-btn ${category === currentCategory ? 'active' : ''}`;
                categoryBtn.textContent = category;
                categoryBtn.onclick = () => {
                    currentCategory = category;
                    loadMenuItems(cook, category);
                    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
                    categoryBtn.classList.add('active');
                };
                categoriesContainer.appendChild(categoryBtn);
            });
            
            // Load initial menu items
            loadMenuItems(cook, currentCategory);
            
            showPage('menu');
        }

        // Load menu items
        function loadMenuItems(cook, category) {
            const menuItemsContainer = document.getElementById('menu-items');
            menuItemsContainer.innerHTML = '';
            
            if (cook.meals[category]) {
                cook.meals[category].forEach(item => {
                    const menuItem = document.createElement('div');
                    menuItem.className = 'menu-item';
                    
                    menuItem.innerHTML = `
                        <div class="item-header">
                            <h3 class="item-name">${item.name}</h3>
                            <span class="item-price">₹${item.price}</span>
                        </div>
                        <p class="item-details">${item.portion} • ${item.calories} calories</p>
                        <div class="item-actions">
                            <div class="quantity-controls">
                                <button class="quantity-btn" onclick="decreaseQuantity('${item.name}')">-</button>
                                <span class="quantity" id="quantity-${item.name}">0</span>
                                <button class="quantity-btn" onclick="increaseQuantity('${item.name}')">+</button>
                            </div>
                            <button class="add-to-cart-btn" onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
                        </div>
                    `;
                    
                    menuItemsContainer.appendChild(menuItem);
                });
            }
        }

        // Cart functionality
        function addToCart(itemName, price) {
            const existingItem = cart.find(item => item.name === itemName);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    name: itemName,
                    price: price,
                    quantity: 1
                });
            }
            
            updateCart();
            showToast(`${itemName} added to cart!`);
        }

        function increaseQuantity(itemName) {
            const quantityElement = document.getElementById(`quantity-${itemName}`);
            let quantity = parseInt(quantityElement.textContent);
            quantityElement.textContent = quantity + 1;
        }

        function decreaseQuantity(itemName) {
            const quantityElement = document.getElementById(`quantity-${itemName}`);
            let quantity = parseInt(quantityElement.textContent);
            if (quantity > 0) {
                quantityElement.textContent = quantity - 1;
            }
        }

        function updateCart() {
            const cartItemsContainer = document.getElementById('cart-items');
            const cartTotalElement = document.getElementById('cart-total');
            
            cartItemsContainer.innerHTML = '';
            
            let total = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                
                cartItem.innerHTML = `
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-quantity">x${item.quantity}</span>
                    <span class="cart-item-price">₹${itemTotal}</span>
                `;
                
                cartItemsContainer.appendChild(cartItem);
            });
            
            cartTotalElement.textContent = `₹${total}`;
            
            // Show cart if it has items
            if (cart.length > 0) {
                document.getElementById('cart-section').classList.add('active');
            }
        }

        function toggleCart() {
            const cartSection = document.getElementById('cart-section');
            cartSection.classList.toggle('active');
        }

        function clearCart() {
            cart = [];
            updateCart();
            showToast('Cart cleared!');
        }

        function showDeliveryOptions() {
            if (cart.length === 0) {
                showToast('Your cart is empty!');
                return;
            }
            
            // Update cook info for pickup
            if (currentCook) {
                document.getElementById('cook-address').textContent = currentCook.address;
                document.getElementById('cook-phone').textContent = currentCook.phone;
            }
            
            showPage('delivery');
        }

        function selectDeliveryOption(option) {
            selectedDeliveryOption = option;
            
            // Remove selected class from all options
            document.querySelectorAll('.delivery-option').forEach(el => {
                el.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            event.currentTarget.classList.add('selected');
            
            // Show/hide forms
            if (option === 'delivery') {
                document.getElementById('delivery-form').style.display = 'block';
                document.getElementById('pickup-info').style.display = 'none';
            } else {
                document.getElementById('delivery-form').style.display = 'none';
                document.getElementById('pickup-info').style.display = 'block';
            }
        }

        function contactOnWhatsApp() {
            if (currentCook) {
                const message = `Hello ${currentCook.name}, I would like to know more about your food and pickup details.`;
                const url = `https://wa.me/${currentCook.phone.replace('+', '')}?text=${encodeURIComponent(message)}`;
                window.open(url, '_blank');
            }
        }

        function confirmOrder() {
            if (!selectedDeliveryOption) {
                showToast('Please select a delivery option');
                return;
            }
            
            // Calculate total
            let total = 0;
            cart.forEach(item => {
                total += item.price * item.quantity;
            });
            
            // Add delivery fee if applicable
            const deliveryFee = selectedDeliveryOption === 'delivery' ? 30 : 0;
            const finalTotal = total + deliveryFee;
            
            // Update order status page
            document.getElementById('status-icon').textContent = '⏳';
            document.getElementById('status-title').textContent = 'Preparing Your Food';
            document.getElementById('status-message').textContent = 'Your order is being prepared with love and care. Please wait while we get it ready for you.';
            
            const statusDetails = document.getElementById('status-details');
            statusDetails.innerHTML = '';
            
            // Add order items
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                const statusItem = document.createElement('div');
                statusItem.className = 'status-item';
                statusItem.innerHTML = `
                    <span>${item.name} x${item.quantity}</span>
                    <span>₹${itemTotal}</span>
                `;
                statusDetails.appendChild(statusItem);
            });
            
            // Add delivery fee and total
            if (deliveryFee > 0) {
                const deliveryItem = document.createElement('div');
                deliveryItem.className = 'status-item';
                deliveryItem.innerHTML = `
                    <span>Delivery Fee</span>
                    <span>₹${deliveryFee}</span>
                `;
                statusDetails.appendChild(deliveryItem);
            }
            
            const totalItem = document.createElement('div');
            totalItem.className = 'status-total';
            totalItem.innerHTML = `
                <span>Total</span>
                <span>₹${finalTotal}</span>
            `;
            statusDetails.appendChild(totalItem);
            
            // Show order status page
            showPage('order-status');
            
            // Clear cart
            cart = [];
            updateCart();
            
            // Simulate food preparation and delivery
            setTimeout(() => {
                document.getElementById('status-icon').textContent = '✅';
                document.getElementById('status-title').textContent = selectedDeliveryOption === 'delivery' ? 'Your Food Is Out For Delivery!' : 'Your Food Is Ready!';
                document.getElementById('status-message').textContent = selectedDeliveryOption === 'delivery' 
                    ? 'Your food is out for delivery! Please pay the delivery fee upon arrival.' 
                    : 'Your food is ready for pickup. Please collect it from the cook\'s location.';
            }, 5000);
        }

        // Toast functionality
        function showToast(message) {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        // Login functionality
        function openLoginModal() {
            document.getElementById('login-modal').classList.add('active');
        }

        function closeLoginModal() {
            document.getElementById('login-modal').classList.remove('active');
        }

        function handleLogin(event) {
            event.preventDefault();
            closeLoginModal();
            showToast('Login successful! Welcome back!');
        }

        // Initialize the app
        document.addEventListener('DOMContentLoaded', function() {
            loadCooks();
        });