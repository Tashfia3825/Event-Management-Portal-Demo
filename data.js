/* Entirely synthetic portfolio demo data. No client records. */
(function(){
  const year = new Date().getFullYear();
  window.DEMO_DATA = {
  "businessHours": {
    "openDays": [
      2,
      3,
      4,
      5,
      6
    ],
    "openTime": "10:00",
    "closeTime": "19:00",
    "closedDays": [
      0,
      1
    ]
  },
  "holidayOverridesOpen": [
    "11-27",
    "12-24"
  ],
  "vendors": [
    {
      "id": "demo-v1",
      "name": "Demo Music 01",
      "category": "Musician",
      "tags": [
        "Acoustic",
        "Guitar"
      ],
      "phone": "202-555-0101",
      "email": "vendor1@example.com",
      "img": "",
      "rating": 4,
      "recommendations": [
        "Community Music Night"
      ],
      "scheduled": [
        {
          "date": `${year}-04-18`,
          "event": "Community Music Night",
          "start": "18:00",
          "end": "20:00"
        }
      ]
    },
    {
      "id": "demo-v2",
      "name": "Demo Kitchen 02",
      "category": "Food Truck",
      "tags": [
        "Sandwiches",
        "Vegetarian"
      ],
      "phone": "202-555-0102",
      "email": "vendor2@example.com",
      "img": "",
      "rating": 5,
      "recommendations": [
        "Terrace Lunch"
      ],
      "scheduled": [
        {
          "date": `${year}-05-23`,
          "event": "Terrace Lunch",
          "start": "11:30",
          "end": "14:30"
        }
      ]
    },
    {
      "id": "demo-v3",
      "name": "Demo Floral 03",
      "category": "Decor/Flowers",
      "tags": [
        "Greenery",
        "Centerpieces"
      ],
      "phone": "202-555-0103",
      "email": "vendor3@example.com",
      "img": "",
      "rating": 4,
      "recommendations": [
        "Celebration Reception"
      ],
      "scheduled": [
        {
          "date": `${year}-06-20`,
          "event": "Celebration Reception",
          "start": "16:00",
          "end": "21:00"
        }
      ]
    },
    {
      "id": "demo-v4",
      "name": "Demo Kitchen 04",
      "category": "Food Truck",
      "tags": [
        "Grill",
        "Vegan"
      ],
      "phone": "202-555-0104",
      "email": "vendor4@example.com",
      "img": "",
      "rating": 3,
      "recommendations": [
        "Outdoor Market"
      ],
      "scheduled": [
        {
          "date": `${year}-07-11`,
          "event": "Outdoor Market",
          "start": "12:00",
          "end": "18:30"
        }
      ]
    },
    {
      "id": "demo-v5",
      "name": "Demo Music 05",
      "category": "Musician",
      "tags": [
        "Piano",
        "Instrumental"
      ],
      "phone": "202-555-0105",
      "email": "vendor5@example.com",
      "img": "",
      "rating": 5,
      "recommendations": [
        "Evening Reception"
      ],
      "scheduled": [
        {
          "date": `${year}-08-15`,
          "event": "Evening Reception",
          "start": "17:00",
          "end": "20:30"
        }
      ]
    },
    {
      "id": "demo-v6",
      "name": "Demo Desserts 06",
      "category": "Food Truck",
      "tags": [
        "Desserts",
        "Pastries"
      ],
      "phone": "202-555-0106",
      "email": "vendor6@example.com",
      "img": "",
      "rating": 4,
      "recommendations": [
        "Autumn Open House"
      ],
      "scheduled": [
        {
          "date": `${year}-09-12`,
          "event": "Autumn Open House",
          "start": "13:00",
          "end": "17:00"
        }
      ]
    }
  ],
  "privateEvents": [
    {
      "id": "demo-e1",
      "date": `${year}-06-20`,
      "name": "Sample Celebration Reception",
      "type": "Wedding",
      "location": "Main Hall",
      "vendors": [
        "Demo Floral 03",
        "Demo Music 01"
      ],
      "guests": 85,
      "status": "Confirmed",
      "notes": "Fictional demonstration event; setup begins at 3pm."
    },
    {
      "id": "demo-e2",
      "date": `${year}-08-15`,
      "name": "Sample Team Gathering",
      "type": "Corporate",
      "location": "Studio",
      "vendors": [
        "Demo Music 05",
        "Demo Kitchen 02"
      ],
      "guests": 32,
      "status": "Hold",
      "notes": "Fictional demonstration event; pending schedule review."
    }
  ],
  "sampleEvents": [
    {
      "date": `${year}-04-18`,
      "label": "Sample Acoustic Session",
      "type": "mus",
      "start": "18:00",
      "end": "20:00"
    },
    {
      "date": `${year}-05-23`,
      "label": "Sample Lunch Pop-up",
      "type": "food",
      "start": "11:30",
      "end": "14:30"
    },
    {
      "date": `${year}-09-12`,
      "label": "Sample Open House",
      "type": "priv",
      "start": "13:00",
      "end": "17:00"
    }
  ]
};
})();
