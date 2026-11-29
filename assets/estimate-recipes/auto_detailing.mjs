export default {
  "trade": "auto_detailing",
  "label": "Auto detailing",
  "kind": "A",
  "assist": true,
  "serviceField": "service",
  "fields": [
    {
      "key": "service",
      "label": "What do you want done?",
      "type": "multi",
      "options": [
        {
          "value": "exterior",
          "label": "Exterior wash and wax"
        },
        {
          "value": "interior",
          "label": "Interior deep clean"
        },
        {
          "value": "correction",
          "label": "Paint correction"
        },
        {
          "value": "ceramic",
          "label": "Ceramic coating"
        },
        {
          "value": "touchup",
          "label": "Paint chip touch-up"
        }
      ],
      "default": [
        "exterior",
        "interior"
      ],
      "minPick": 1
    },
    {
      "key": "vehicle",
      "label": "Vehicle size",
      "type": "select",
      "options": [
        {
          "value": "car",
          "label": "Car"
        },
        {
          "value": "suv",
          "label": "SUV"
        },
        {
          "value": "truck",
          "label": "Truck"
        },
        {
          "value": "van",
          "label": "Van"
        }
      ],
      "default": "car"
    },
    {
      "key": "condition",
      "label": "Condition",
      "type": "select",
      "options": [
        {
          "value": "normal",
          "label": "Normal"
        },
        {
          "value": "dirty",
          "label": "Dirty"
        },
        {
          "value": "very_dirty",
          "label": "Very dirty"
        }
      ],
      "default": "normal"
    },
    {
      "key": "extras",
      "label": "Add-ons",
      "type": "multi",
      "minPick": 0,
      "default": [],
      "options": [
        {
          "value": "pet_hair",
          "label": "Pet hair removal"
        },
        {
          "value": "engine",
          "label": "Engine bay"
        },
        {
          "value": "headlights",
          "label": "Headlight restoration"
        },
        {
          "value": "odor",
          "label": "Odor treatment"
        }
      ]
    }
  ],
  "rules": [
    {
      "field": "service",
      "op": "add",
      "prices": {
        "exterior": "service_exterior",
        "interior": "service_interior",
        "correction": "service_correction",
        "ceramic": "service_ceramic",
        "touchup": "service_touchup"
      }
    },
    {
      "field": "service",
      "op": "bundle",
      "values": [
        "exterior",
        "interior"
      ],
      "price": "bundle_full",
      "label": "Full detail savings (inside + outside)"
    },
    {
      "field": "vehicle",
      "op": "multiply",
      "prices": {
        "car": "vehicle_car",
        "suv": "vehicle_suv",
        "truck": "vehicle_truck",
        "van": "vehicle_van"
      }
    },
    {
      "field": "condition",
      "op": "multiply",
      "prices": {
        "normal": "condition_normal",
        "dirty": "condition_dirty",
        "very_dirty": "condition_very_dirty"
      }
    },
    {
      "field": "extras",
      "op": "add",
      "prices": {
        "pet_hair": "pet_hair_yes",
        "engine": "engine_yes",
        "headlights": "headlights_yes",
        "odor": "odor_yes"
      }
    }
  ],
  "prices": {
    "minimum": {
      "label": "Minimum charge",
      "default": 0,
      "unit": "cents"
    },
    "range_low": {
      "label": "Range below estimate (%)",
      "default": 1000,
      "unit": "bps",
      "max": 9000
    },
    "range_high": {
      "label": "Range above estimate (%)",
      "default": 1500,
      "unit": "bps",
      "max": 10000
    },
    "service_exterior": {
      "label": "Exterior wash and wax",
      "default": 10000,
      "unit": "cents"
    },
    "service_interior": {
      "label": "Interior deep clean",
      "default": 12500,
      "unit": "cents"
    },
    "service_correction": {
      "label": "Paint correction",
      "default": 60000,
      "unit": "cents"
    },
    "service_ceramic": {
      "label": "Ceramic coating",
      "default": 160000,
      "unit": "cents"
    },
    "vehicle_car": {
      "label": "Vehicle size — Car",
      "default": 10000,
      "unit": "bps",
      "max": 30000
    },
    "vehicle_suv": {
      "label": "Vehicle size — SUV",
      "default": 13750,
      "unit": "bps",
      "max": 30000
    },
    "vehicle_truck": {
      "label": "Vehicle size — Truck",
      "default": 17500,
      "unit": "bps",
      "max": 30000
    },
    "vehicle_van": {
      "label": "Vehicle size — Van",
      "default": 18750,
      "unit": "bps",
      "max": 30000
    },
    "condition_normal": {
      "label": "Condition — Normal",
      "default": 10000,
      "unit": "bps",
      "max": 30000
    },
    "condition_dirty": {
      "label": "Condition — Dirty",
      "default": 12500,
      "unit": "bps",
      "max": 30000
    },
    "condition_very_dirty": {
      "label": "Condition — Very dirty",
      "default": 15000,
      "unit": "bps",
      "max": 30000
    },
    "pet_hair_yes": {
      "label": "Pet hair removal",
      "default": 5000,
      "unit": "cents"
    },
    "engine_yes": {
      "label": "Engine bay",
      "default": 5000,
      "unit": "cents"
    },
    "headlights_yes": {
      "label": "Headlight restoration",
      "default": 7500,
      "unit": "cents"
    },
    "odor_yes": {
      "label": "Odor treatment",
      "default": 7500,
      "unit": "cents"
    },
    "service_touchup": {
      "label": "Paint chip touch-up",
      "default": 7500,
      "unit": "cents"
    },
    "bundle_full": {
      "label": "Full detail savings (inside + outside)",
      "default": 2500,
      "unit": "cents"
    }
  },
  "notes": [
    "Very dirty interiors or heavy pet hair can add to the price."
  ]
};
