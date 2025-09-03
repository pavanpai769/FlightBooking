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

            const eventSource = new EventSource("http://localhost:8080/flux-sse")
            // inside handleSearch
            eventSource.onmessage = (event) => {
                try {
                    const newData = JSON.parse(event.data);
                    console.log("Received:", newData);

                    setSearchResults((prev) => {
                        if (!prev) return newData;

                        // merge logic: update journeys without wiping everything
                        const merged = { ...prev };

                        if (newData.data?.journeys) {
                            merged.data = { ...prev.data };

                            Object.keys(newData.data.journeys).forEach((journeyKey) => {
                                const newJourneyDetails = newData.data.journeys[journeyKey]?.journeyDetails || [];

                                if (!merged.data.journeys[journeyKey]) {
                                    merged.data.journeys[journeyKey] = { journeyDetails: [] };
                                }

                                const existingFlights = merged.data.journeys[journeyKey].journeyDetails;

                                // merge flights by flightKey
                                newJourneyDetails.forEach((flight) => {
                                    const idx = existingFlights.findIndex((f) => f.flightKey === flight.flightKey);
                                    if (idx !== -1) {
                                        existingFlights[idx] = { ...existingFlights[idx], ...flight };
                                    } else {
                                        existingFlights.push(flight);
                                    }
                                });
                            });
                        }

                        return merged;
                    });
                } catch (err) {
                    console.error("Bad JSON:", err);
                }
            };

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
                                const outboundFlights = searchResults.data.journeys[1]?.journeyDetails || [];
                                const returnFlights = searchResults.data.journeys[0]?.journeyDetails || [];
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