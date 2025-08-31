import React, { useState } from 'react';
import { Search, Plane, Calendar, MapPin, Clock, ArrowRight, IndianRupee, ChevronDown, ChevronUp } from 'lucide-react';

const F = () => {
    const [formData, setFormData] = useState({
        source: '',
        destination: '',
        departureDate: '',
        returnDate: '',
        tripType: 'one-way'
    });

    const [searchResults, setSearchResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [expandedFlights, setExpandedFlights] = useState({});

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSearch = async () => {
        if (!formData.source || !formData.destination || !formData.departureDate) {
            alert('Please fill in all required fields');
            return;
        }

        if (formData.tripType === 'round-trip' && !formData.returnDate) {
            alert('Please select a return date for round trip');
            return;
        }

        setLoading(true);
        console.log('Searching flights with:', formData);

        try {
            // const response = await fetch('your-api-endpoint', {
            //   method: 'POST',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify(formData)
            // });
            // const data = await response.json();
            // setSearchResults(data);

            // Mock response for demonstration
            setTimeout(() => {
                const mockResponse = {
                    "searchKey": null,
                    "journeys": [
                        {
                            "journeyDetails": [],
                            "recommendations": []
                        },
                        {
                            "journeyDetails": [
                                {
                                    "flightKey": "BLRIXRIX15812025-09-23T13:252025-09-23T15:50IXRDELIX11142025-09-23T20:202025-09-23T22:20",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "IXR",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T13:25",
                                                    "arrivalDateTime": "2025-09-23T15:50",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1581",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 145,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "IXR",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T20:20",
                                                    "arrivalDateTime": "2025-09-23T22:20",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1114",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 120,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 27990.0,
                                            "totalFare": 31070.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRBBIIX11342025-09-23T15:102025-09-23T17:20BBIDELIX11302025-09-23T18:502025-09-23T21:25",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "BBI",
                                                    "arrivalTerminal": "T1",
                                                    "departureDateTime": "2025-09-23T15:10",
                                                    "arrivalDateTime": "2025-09-23T17:20",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1134",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 130,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "BBI",
                                                    "departureTerminal": "T1",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T18:50",
                                                    "arrivalDateTime": "2025-09-23T21:25",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1130",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 155,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 11308.0,
                                            "totalFare": 13634.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRHDOIX19742025-09-23T12:502025-09-23T15:40",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "HDO",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T12:50",
                                                    "arrivalDateTime": "2025-09-23T15:40",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1974",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 170,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 12536.0,
                                            "totalFare": 14500.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRDELQP13432025-09-23T05:402025-09-23T09:15",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T1",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T1D",
                                                    "departureDateTime": "2025-09-23T05:40",
                                                    "arrivalDateTime": "2025-09-23T09:15",
                                                    "airlineCode": "QP",
                                                    "flightNumber": "1343",
                                                    "operatingAirline": "QP",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 215,
                                                    "airlineName": "Akasa Air",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 8166.0,
                                            "totalFare": 9497.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRBBIIX12152025-09-23T07:352025-09-23T09:45BBIHDOIX16242025-09-23T12:202025-09-23T14:30",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "BBI",
                                                    "arrivalTerminal": "T1",
                                                    "departureDateTime": "2025-09-23T07:35",
                                                    "arrivalDateTime": "2025-09-23T09:45",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1215",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 130,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "BBI",
                                                    "departureTerminal": "T1",
                                                    "arrivalAirport": "HDO",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T12:20",
                                                    "arrivalDateTime": "2025-09-23T14:30",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1624",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 130,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 21826.0,
                                            "totalFare": 24466.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRSTVIX10872025-09-23T14:452025-09-23T16:45STVDELIX10392025-09-23T23:252025-09-24T01:30",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "STV",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T14:45",
                                                    "arrivalDateTime": "2025-09-23T16:45",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1087",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 120,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "STV",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T23:25",
                                                    "arrivalDateTime": "2025-09-24T01:30",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1039",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 125,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 8270.0,
                                            "totalFare": 10362.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRAMDQP19062025-09-23T21:552025-09-24T00:10AMDDELQP11452025-09-24T05:452025-09-24T07:30",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T1",
                                                    "arrivalAirport": "AMD",
                                                    "arrivalTerminal": "T1",
                                                    "departureDateTime": "2025-09-23T21:55",
                                                    "arrivalDateTime": "2025-09-24T00:10",
                                                    "airlineCode": "QP",
                                                    "flightNumber": "1906",
                                                    "operatingAirline": "QP",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 135,
                                                    "airlineName": "Akasa Air",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "AMD",
                                                    "departureTerminal": "T1",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T1D",
                                                    "departureDateTime": "2025-09-24T05:45",
                                                    "arrivalDateTime": "2025-09-24T07:30",
                                                    "airlineCode": "QP",
                                                    "flightNumber": "1145",
                                                    "operatingAirline": "QP",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 105,
                                                    "airlineName": "Akasa Air",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 15576.0,
                                            "totalFare": 17420.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRDELSG5302025-09-23T23:452025-09-24T03:00",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T1",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T1D",
                                                    "departureDateTime": "2025-09-23T23:45",
                                                    "arrivalDateTime": "2025-09-24T03:00",
                                                    "airlineCode": "SG",
                                                    "flightNumber": "530",
                                                    "operatingAirline": "SG",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 195,
                                                    "airlineName": "SpiceJet",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 11800.0,
                                            "totalFare": 12608.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRPATIX12492025-09-23T13:352025-09-23T16:20PATDELIX10102025-09-23T18:202025-09-23T20:10",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "PAT",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T13:35",
                                                    "arrivalDateTime": "2025-09-23T16:20",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1249",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 165,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "PAT",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T18:20",
                                                    "arrivalDateTime": "2025-09-23T20:10",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1010",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 110,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 16166.0,
                                            "totalFare": 18654.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRIXEIX15802025-09-23T08:402025-09-23T09:55IXEDELIX10372025-09-23T10:452025-09-23T13:45",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "IXE",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T08:40",
                                                    "arrivalDateTime": "2025-09-23T09:55",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1580",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 75,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "IXE",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T10:45",
                                                    "arrivalDateTime": "2025-09-23T13:45",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1037",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 180,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 12066.0,
                                            "totalFare": 14350.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRDELQP13392025-09-23T13:252025-09-23T16:20",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T1",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T1D",
                                                    "departureDateTime": "2025-09-23T13:25",
                                                    "arrivalDateTime": "2025-09-23T16:20",
                                                    "airlineCode": "QP",
                                                    "flightNumber": "1339",
                                                    "operatingAirline": "QP",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 175,
                                                    "airlineName": "Akasa Air",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 7954.0,
                                            "totalFare": 9792.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRDELQP13592025-09-23T05:002025-09-23T07:45",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T1",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T1D",
                                                    "departureDateTime": "2025-09-23T05:00",
                                                    "arrivalDateTime": "2025-09-23T07:45",
                                                    "airlineCode": "QP",
                                                    "flightNumber": "1359",
                                                    "operatingAirline": "QP",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 165,
                                                    "airlineName": "Akasa Air",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 8396.0,
                                            "totalFare": 9953.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRGOXIX12282025-09-23T08:402025-09-23T10:00GOXDELIX27622025-09-23T14:452025-09-23T17:20",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "GOX",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T08:40",
                                                    "arrivalDateTime": "2025-09-23T10:00",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1228",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 80,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "GOX",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T14:45",
                                                    "arrivalDateTime": "2025-09-23T17:20",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "2762",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 155,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 10660.0,
                                            "totalFare": 12872.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRPATSG5312025-09-23T16:502025-09-23T19:35PATDELSG4782025-09-23T21:502025-09-23T23:40",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T1",
                                                    "arrivalAirport": "PAT",
                                                    "arrivalTerminal": "T1",
                                                    "departureDateTime": "2025-09-23T16:50",
                                                    "arrivalDateTime": "2025-09-23T19:35",
                                                    "airlineCode": "SG",
                                                    "flightNumber": "531",
                                                    "operatingAirline": "SG",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 165,
                                                    "airlineName": "SpiceJet",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "PAT",
                                                    "departureTerminal": "T1",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T1D",
                                                    "departureDateTime": "2025-09-23T21:50",
                                                    "arrivalDateTime": "2025-09-23T23:40",
                                                    "airlineCode": "SG",
                                                    "flightNumber": "478",
                                                    "operatingAirline": "SG",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 110,
                                                    "airlineName": "SpiceJet",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 29060.0,
                                            "totalFare": 30110.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRIDRIX20142025-09-23T14:102025-09-23T16:25IDRDELIX11192025-09-23T19:502025-09-23T21:30",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "IDR",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T14:10",
                                                    "arrivalDateTime": "2025-09-23T16:25",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "2014",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 135,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "IDR",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T19:50",
                                                    "arrivalDateTime": "2025-09-23T21:30",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1119",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 100,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 8696.0,
                                            "totalFare": 10812.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRHDOIX19702025-09-23T05:002025-09-23T07:50",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "HDO",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T05:00",
                                                    "arrivalDateTime": "2025-09-23T07:50",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1970",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 170,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 10346.0,
                                            "totalFare": 12202.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRIXRIX12392025-09-23T07:202025-09-23T09:45IXRDELIX12002025-09-23T17:002025-09-23T19:00",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "IXR",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T07:20",
                                                    "arrivalDateTime": "2025-09-23T09:45",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1239",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 145,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "IXR",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T17:00",
                                                    "arrivalDateTime": "2025-09-23T19:00",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1200",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 120,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 26162.0,
                                            "totalFare": 29150.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRIXRIX12392025-09-23T07:202025-09-23T09:45IXRDELIX11032025-09-23T13:552025-09-23T15:55",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "IXR",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T07:20",
                                                    "arrivalDateTime": "2025-09-23T09:45",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1239",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 145,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "IXR",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T13:55",
                                                    "arrivalDateTime": "2025-09-23T15:55",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1103",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 120,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 26162.0,
                                            "totalFare": 29150.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRBBIIX11342025-09-23T15:102025-09-23T17:20BBIDELIX11482025-09-23T20:302025-09-23T22:55",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "BBI",
                                                    "arrivalTerminal": "T1",
                                                    "departureDateTime": "2025-09-23T15:10",
                                                    "arrivalDateTime": "2025-09-23T17:20",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1134",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 130,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "BBI",
                                                    "departureTerminal": "T1",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T20:30",
                                                    "arrivalDateTime": "2025-09-23T22:55",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1148",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 145,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 10296.0,
                                            "totalFare": 12492.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRIDRIX20142025-09-23T14:102025-09-23T16:25IDRDELIX11892025-09-23T21:052025-09-23T22:45",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "IDR",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T14:10",
                                                    "arrivalDateTime": "2025-09-23T16:25",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "2014",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 135,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "IDR",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T21:05",
                                                    "arrivalDateTime": "2025-09-23T22:45",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1189",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 100,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 14614.0,
                                            "totalFare": 17026.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRSTVIX10872025-09-23T14:452025-09-23T16:45STVDELIX11732025-09-23T20:102025-09-23T22:15",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "STV",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T14:45",
                                                    "arrivalDateTime": "2025-09-23T16:45",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1087",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 120,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "STV",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T20:10",
                                                    "arrivalDateTime": "2025-09-23T22:15",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1173",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 125,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 8270.0,
                                            "totalFare": 10362.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRIXRIX15812025-09-23T13:252025-09-23T15:50IXRDELIX12002025-09-23T17:002025-09-23T19:00",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "IXR",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T13:25",
                                                    "arrivalDateTime": "2025-09-23T15:50",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1581",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 145,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "IXR",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T17:00",
                                                    "arrivalDateTime": "2025-09-23T19:00",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1200",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 120,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 27990.0,
                                            "totalFare": 31070.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRMAAIX11372025-09-23T21:302025-09-23T22:45MAAHDOIX16212025-09-24T05:502025-09-24T08:30",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "MAA",
                                                    "arrivalTerminal": "T4",
                                                    "departureDateTime": "2025-09-23T21:30",
                                                    "arrivalDateTime": "2025-09-23T22:45",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1137",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 75,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "MAA",
                                                    "departureTerminal": "T4",
                                                    "arrivalAirport": "HDO",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-24T05:50",
                                                    "arrivalDateTime": "2025-09-24T08:30",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1621",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 160,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 14774.0,
                                            "totalFare": 17062.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRVNSIX10862025-09-23T08:002025-09-23T10:45VNSHDOIX29782025-09-23T12:052025-09-23T13:40",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "VNS",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T08:00",
                                                    "arrivalDateTime": "2025-09-23T10:45",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1086",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 165,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "VNS",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "HDO",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T12:05",
                                                    "arrivalDateTime": "2025-09-23T13:40",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "2978",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 95,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 16048.0,
                                            "totalFare": 18396.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRGOXIX11392025-09-23T18:552025-09-23T20:15GOXDELIX27642025-09-23T21:152025-09-23T23:50",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "GOX",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T18:55",
                                                    "arrivalDateTime": "2025-09-23T20:15",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1139",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 80,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "GOX",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T21:15",
                                                    "arrivalDateTime": "2025-09-23T23:50",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "2764",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 155,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 10660.0,
                                            "totalFare": 12872.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRPNQIX11382025-09-23T14:052025-09-23T15:45PNQDELIX11192025-09-23T17:552025-09-23T21:30",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "PNQ",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T14:05",
                                                    "arrivalDateTime": "2025-09-23T15:45",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1138",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 100,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "PNQ",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T17:55",
                                                    "arrivalDateTime": "2025-09-23T21:30",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1119",
                                                    "operatingAirline": "IX",
                                                    "stops": 1,
                                                    "equipment": null,
                                                    "durationInMins": 215,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": [
                                                        {
                                                            "index": null,
                                                            "arrivalDateTime": "2025-09-23T19:20",
                                                            "departureDateTime": "2025-09-23T19:50",
                                                            "stopAirport": "IDR",
                                                            "stopDuration": "30 mins",
                                                            "stopAirportName": "Devi Ahilyabai Holkar International Airport"
                                                        }
                                                    ]
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 12676.0,
                                            "totalFare": 14988.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRBBIIX12152025-09-23T07:352025-09-23T09:45BBIDELIX11492025-09-23T12:002025-09-23T14:35",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "BBI",
                                                    "arrivalTerminal": "T1",
                                                    "departureDateTime": "2025-09-23T07:35",
                                                    "arrivalDateTime": "2025-09-23T09:45",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1215",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 130,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "BBI",
                                                    "departureTerminal": "T1",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T12:00",
                                                    "arrivalDateTime": "2025-09-23T14:35",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1149",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 155,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 21700.0,
                                            "totalFare": 24464.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                },
                                {
                                    "flightKey": "BLRVNSIX25062025-09-23T13:102025-09-23T15:50VNSDELIX12032025-09-23T21:352025-09-23T23:10",
                                    "journeyType": "OUTBOUND",
                                    "journeySegments": [
                                        {
                                            "type": "OUTBOUND",
                                            "legs": [
                                                {
                                                    "departureAirport": "BLR",
                                                    "departureTerminal": "T2",
                                                    "arrivalAirport": "VNS",
                                                    "arrivalTerminal": "",
                                                    "departureDateTime": "2025-09-23T13:10",
                                                    "arrivalDateTime": "2025-09-23T15:50",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "2506",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 160,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                },
                                                {
                                                    "departureAirport": "VNS",
                                                    "departureTerminal": "",
                                                    "arrivalAirport": "DEL",
                                                    "arrivalTerminal": "T3",
                                                    "departureDateTime": "2025-09-23T21:35",
                                                    "arrivalDateTime": "2025-09-23T23:10",
                                                    "airlineCode": "IX",
                                                    "flightNumber": "1203",
                                                    "operatingAirline": "IX",
                                                    "stops": 0,
                                                    "equipment": null,
                                                    "durationInMins": 95,
                                                    "airlineName": "Air India Express",
                                                    "stopDetails": null
                                                }
                                            ]
                                        }
                                    ],
                                    "PriceSummaries": [
                                        {
                                            "partnerName": "goibibo",
                                            "splrtFareFlight": null,
                                            "bookingClass": null,
                                            "baseFare": 27560.0,
                                            "totalFare": 30616.0,
                                            "totalTax": null,
                                            "strikedOffPrice": null,
                                            "refundStatus": true,
                                            "foodAllowance": null,
                                            "baggageAllowance": null,
                                            "transitVisaRequired": false,
                                            "specialFareType": ""
                                        }
                                    ]
                                }
                            ],
                            "recommendations": []
                        }
                    ]
                }
                setSearchResults(mockResponse);
                setLoading(false);
            }, 1500);

        } catch (error) {
            console.error('Error searching flights:', error);
            setLoading(false);
        }
    };

    const formatTime = (dateTimeString) => {
        return new Date(dateTimeString).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
    };

    const formatDuration = (mins) => {
        const hours = Math.floor(mins / 60);
        const minutes = mins % 60;
        return `${hours}h ${minutes}m`;
    };

    const handleNewSearch = () => {
        setSearchResults(null);
        setExpandedFlights({});
    };

    const toggleFlightDetails = (flightKey) => {
        setExpandedFlights(prev => ({
            ...prev,
            [flightKey]: !prev[flightKey]
        }));
    };

    const getFlightSummary = (flight) => {
        const firstLeg = flight.journeySegments[0].legs[0];
        const lastSegment = flight.journeySegments[flight.journeySegments.length - 1];
        const lastLeg = lastSegment.legs[lastSegment.legs.length - 1];

        return {
            departureTime: formatTime(firstLeg.departureDateTime),
            departureAirport: firstLeg.departureAirport,
            arrivalTime: formatTime(lastLeg.arrivalDateTime),
            arrivalAirport: lastLeg.arrivalAirport
        };
    };

    const FlightCard = ({ flight, isExpanded, onToggle }) => {
        const summary = getFlightSummary(flight);

        return (
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border">
                {/* Summary Row */}
                <div className="p-4">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-4">
                            <div className="text-lg font-bold text-gray-800">
                                {summary.departureTime} {summary.departureAirport} → {summary.arrivalTime} {summary.arrivalAirport}
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="text-right">
                                {flight.PriceSummaries.map((price, index) => (
                                    <div key={index} className="text-lg font-bold text-green-600">
                                        ₹{price.totalFare.toLocaleString()}
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={onToggle}
                                className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 transition-colors"
                            >
                                <span className="text-sm">Show {isExpanded ? 'less' : 'more'} details</span>
                                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                    <div className="border-t bg-gray-50 p-4">
                        <div className="space-y-4">
                            {/* Flight Legs */}
                            <div>
                                <h4 className="font-semibold text-gray-700 mb-3">Flight Details</h4>
                                {flight.journeySegments.map((segment, segmentIndex) => (
                                    <div key={segmentIndex} className="space-y-3">
                                        {segment.legs.map((leg, legIndex) => (
                                            <div key={legIndex} className="bg-white p-3 rounded border">
                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
                                                    <div>
                                                        <div className="text-sm text-gray-500">Departure</div>
                                                        <div className="font-medium">{leg.departureAirport}{leg.departureTerminal && ` T${leg.departureTerminal}`}</div>
                                                        <div className="text-lg font-bold">{formatTime(leg.departureDateTime)}</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-sm text-gray-500">Arrival</div>
                                                        <div className="font-medium">{leg.arrivalAirport}{leg.arrivalTerminal && ` T${leg.arrivalTerminal}`}</div>
                                                        <div className="text-lg font-bold">{formatTime(leg.arrivalDateTime)}</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-sm text-gray-500">Airline</div>
                                                        <div className="font-medium">{leg.airlineName}</div>
                                                        <div className="text-sm">{leg.airlineCode} {leg.flightNumber}</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-sm text-gray-500">Duration</div>
                                                        <div className="font-medium">{formatDuration(leg.durationInMins)}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>

                            {/* Pricing Options */}
                            <div>
                                <h4 className="font-semibold text-gray-700 mb-3">Pricing Options</h4>
                                <div className="space-y-2">
                                    {flight.PriceSummaries.map((price, index) => (
                                        <div key={index} className="bg-white p-3 rounded border flex justify-between items-center">
                                            <div>
                                                <div className="font-medium">{price.partnerName}</div>
                                                {price.refundStatus && <div className="text-sm text-green-600">Refundable</div>}
                                            </div>
                                            <div className="text-right">
                                                <div className="text-lg font-bold text-green-600">₹{price.totalFare.toLocaleString()}</div>
                                                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded text-sm mt-1">
                                                    Book Now
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center mb-4">
                        <Plane className="text-blue-600 w-8 h-8 mr-3" />
                        <h1 className="text-4xl font-bold text-gray-800">FlightFinder</h1>
                    </div>
                    <p className="text-gray-600 text-lg">Find and book your perfect flight</p>
                </div>

                {/* Show Search Form or Results */}
                {!searchResults ? (
                    <>
                        {/* Booking Form */}
                        <div className="max-w-4xl mx-auto">
                            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                                <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">Search Flights</h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                    {/* Trip Type */}
                                    <div className="space-y-3 md:col-span-2 lg:col-span-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-3">Trip Type</label>
                                        <div className="flex gap-6">
                                            <label className="flex items-center cursor-pointer">
                                                <input
                                                    type="radio"
                                                    name="tripType"
                                                    value="one-way"
                                                    checked={formData.tripType === 'one-way'}
                                                    onChange={(e) => handleInputChange('tripType', e.target.value)}
                                                    className="mr-3 text-blue-600 focus:ring-blue-500"
                                                />
                                                <span className="text-gray-700 font-medium">One Way</span>
                                            </label>
                                            <label className="flex items-center cursor-pointer">
                                                <input
                                                    type="radio"
                                                    name="tripType"
                                                    value="round-trip"
                                                    checked={formData.tripType === 'round-trip'}
                                                    onChange={(e) => handleInputChange('tripType', e.target.value)}
                                                    className="mr-3 text-blue-600 focus:ring-blue-500"
                                                />
                                                <span className="text-gray-700 font-medium">Round Trip</span>
                                            </label>
                                        </div>
                                    </div>

                                    {/* Source */}
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-gray-700">
                                            <MapPin className="inline w-4 h-4 mr-2" />
                                            From
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Source city"
                                            value={formData.source}
                                            onChange={(e) => handleInputChange('source', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800"
                                        />
                                    </div>

                                    {/* Destination */}
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-gray-700">
                                            <MapPin className="inline w-4 h-4 mr-2" />
                                            To
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Destination city"
                                            value={formData.destination}
                                            onChange={(e) => handleInputChange('destination', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800"
                                        />
                                    </div>

                                    {/* Departure Date */}
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-gray-700">
                                            <Calendar className="inline w-4 h-4 mr-2" />
                                            Departure Date
                                        </label>
                                        <input
                                            type="date"
                                            min={today}
                                            value={formData.departureDate}
                                            onChange={(e) => handleInputChange('departureDate', e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800"
                                        />
                                    </div>

                                    {/* Return Date - Only show for round trip */}
                                    {formData.tripType === 'round-trip' && (
                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-gray-700">
                                                <Calendar className="inline w-4 h-4 mr-2" />
                                                Return Date
                                            </label>
                                            <input
                                                type="date"
                                                min={formData.departureDate || today}
                                                value={formData.returnDate}
                                                onChange={(e) => handleInputChange('returnDate', e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800"
                                            />
                                        </div>
                                    )}
                                </div>

                                {/* Search Button */}
                                <div className="text-center">
                                    <button
                                        onClick={handleSearch}
                                        disabled={loading}
                                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-white font-semibold py-4 px-12 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center mx-auto"
                                    >
                                        {loading ? (
                                            <>
                                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                                Searching...
                                            </>
                                        ) : (
                                            <>
                                                <Search className="w-5 h-5 mr-2" />
                                                Search Flights
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        {/* Search Results */}
                        <div className="max-w-6xl mx-auto">
                            {/* Search Summary Header */}
                            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-800">Flight Results</h2>
                                        <p className="text-gray-600">
                                            {formData.source} → {formData.destination} • {formData.departureDate}
                                            {formData.tripType === 'round-trip' && ` • Return: ${formData.returnDate}`}
                                        </p>
                                    </div>
                                    <button
                                        onClick={handleNewSearch}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
                                    >
                                        New Search
                                    </button>
                                </div>
                            </div>

                            {/* Flight Results */}
                            {(() => {
                                const outboundFlights = searchResults.journeys[1]?.journeyDetails || [];
                                const returnFlights = searchResults.journeys[0]?.journeyDetails || [];
                                const isRoundTrip = outboundFlights.length > 0 && returnFlights.length > 0;
                                const isOneWay = outboundFlights.length > 0 && returnFlights.length === 0;

                                if (isOneWay) {
                                    // One-way trip: show all flights in one list
                                    return (
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-700 mb-4">Available Flights</h3>
                                            <div className="space-y-4">
                                                {outboundFlights.map((flight, index) => (
                                                    <FlightCard
                                                        key={flight.flightKey}
                                                        flight={flight}
                                                        isExpanded={expandedFlights[flight.flightKey] || false}
                                                        onToggle={() => toggleFlightDetails(flight.flightKey)}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    );
                                }

                                if (isRoundTrip) {
                                    // Round trip: show two columns
                                    return (
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                            {/* Outbound Flights */}
                                            <div>
                                                <h3 className="text-xl font-semibold text-gray-700 mb-4">Outbound Flights</h3>
                                                <div className="space-y-4">
                                                    {outboundFlights.map((flight, index) => (
                                                        <FlightCard
                                                            key={flight.flightKey}
                                                            flight={flight}
                                                            isExpanded={expandedFlights[flight.flightKey] || false}
                                                            onToggle={() => toggleFlightDetails(flight.flightKey)}
                                                        />
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Return Flights */}
                                            <div>
                                                <h3 className="text-xl font-semibold text-gray-700 mb-4">Return Flights</h3>
                                                <div className="space-y-4">
                                                    {returnFlights.map((flight, index) => (
                                                        <FlightCard
                                                            key={flight.flightKey}
                                                            flight={flight}
                                                            isExpanded={expandedFlights[flight.flightKey] || false}
                                                            onToggle={() => toggleFlightDetails(flight.flightKey)}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                }

                                return (
                                    <div className="text-center py-8">
                                        <p className="text-gray-500">No flights found for your search criteria.</p>
                                    </div>
                                );
                            })()}
                        </div>
                    </>
                )}

                {/* Development Info - Only show when searching */}
                {!searchResults && (
                    <div className="mt-8 max-w-4xl mx-auto bg-gray-50 rounded-lg p-4">
                        <h3 className="font-medium text-gray-700 mb-2">Form Data (for development):</h3>
                        <pre className="text-sm text-gray-600 bg-white p-3 rounded border overflow-auto">
              {JSON.stringify(formData, null, 2)}
            </pre>
                    </div>
                )}
            </div>
        </div>
    );
};

export default F;