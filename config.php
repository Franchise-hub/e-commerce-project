<?php
// Store settings and product catalogue for STORM LAGOS.
// Replace this number with your real WhatsApp number (country code + number, no + or spaces).
$stormConfig = [
    'whatsappNumber' => '2348000000000',
    'products' => json_decode(<<<'JSON'
[
    {
        "id": 1,
        "cat": "hoodie",
        "name": "Storm Shell Hoodie",
        "price": 65000,
        "imgs": [
            "1556821840-3a63f95609a7",
            "1578768079052-aa76e52ff62e"
        ]
    },
    {
        "id": 2,
        "cat": "cap",
        "name": "Never Stop Cap",
        "price": 25000,
        "imgs": [
            "1588850561407-ed78c282e89b",
            "1575428652377-a2d80e2277fc"
        ]
    },
    {
        "id": 3,
        "cat": "sneaker",
        "name": "Voltage Runner",
        "price": 85000,
        "imgs": [
            "1542291026-7eec264c27ff",
            "1549298916-b41d501d3772"
        ]
    },
    {
        "id": 4,
        "cat": "tee",
        "name": "Oversized Drip Tee",
        "price": 30000,
        "imgs": [
            "1521572163474-6864f9cf17ab",
            "1576566588028-4147f3842f27"
        ]
    },
    {
        "id": 5,
        "cat": "hoodie",
        "name": "Lagos Heavy Hoodie",
        "price": 58000,
        "imgs": [
            "1620799140408-edc6dcb6d633",
            "1618354691373-d851c5c3a990"
        ]
    },
    {
        "id": 6,
        "cat": "cap",
        "name": "Panel Dad Cap",
        "price": 28000,
        "imgs": [
            "1521369909029-2afed882baee",
            "1534215754734-18e55d13e346"
        ]
    },
    {
        "id": 7,
        "cat": "sneaker",
        "name": "Tidal High-Top",
        "price": 78000,
        "imgs": [
            "1491553895911-0055eca6402d",
            "1552346154-21d32810aba3"
        ]
    },
    {
        "id": 8,
        "cat": "tee",
        "name": "Static Graphic Tee",
        "price": 32000,
        "imgs": [
            "1503342217505-b0a15ec3261c",
            "1583743814966-8936f5b7be1a"
        ]
    }
]
JSON
    , true),
];
