import React, { useState } from 'react';

const GeocodeDebugger = () => {
  const [address, setAddress] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const testGeocode = async () => {
    if (!address.trim()) return;
    
    setLoading(true);
    setResults([]);
    
    try {
      const queries = [
        address,
        address.replace(/,\s*/g, ', '),
        address.split(',').slice(-2).join(', '),
        address.split(',')[0]
      ];

      const allResults = [];

      for (const query of queries) {
        const encodedAddress = encodeURIComponent(query.trim());
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodedAddress}&limit=3&addressdetails=1`
        );
        const data = await response.json();
        
        if (data && data.length > 0) {
          allResults.push({
            query,
            results: data.map(item => ({
              display_name: item.display_name,
              lat: item.lat,
              lon: item.lon,
              importance: item.importance,
              class: item.class,
              type: item.type,
              place_id: item.place_id
            }))
          });
        }
        
        // Rate limiting
        await new Promise(resolve => setTimeout(resolve, 200));
      }
      
      setResults(allResults);
    } catch (error) {
      console.error('Geocoding test failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hidden xl:max-w-4xl !p-20 !mx-auto">
      <h2 className="text-2xl font-bold !mb-4">Geocoding Debugger</h2>
      
      <div className="!mb-4">
        <label className="block text-sm font-medium !mb-2">
          Test Address:
        </label>
        <div className="flex gap-2 !p-2">
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter address to test (e.g., 123 Main St, New York, NY, USA)"
            className="flex-1 !px-3 !py-2 border !border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={testGeocode}
            disabled={loading}
            className="!px-4 !py-2 bg-blue-500 text-white rounded-md !hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Test Geocode'}
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="!space-y-4">
          {results.map((queryResult, idx) => (
            <div key={idx} className="border rounded-lg !p-4">
              <h3 className="font-semibold text-lg mb-2">
                Query: "{queryResult.query}"
              </h3>
              
              {queryResult.results.map((result, resultIdx) => (
                <div key={resultIdx} className="!mb-3 !p-3 bg-gray-50 rounded border-l-4 border-blue-400">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <div>
                      <strong>Address:</strong> {result.display_name}
                    </div>
                    <div>
                      <strong>Coordinates:</strong> {result.lat}, {result.lon}
                    </div>
                    <div>
                      <strong>Importance:</strong> {result.importance}
                    </div>
                    <div>
                      <strong>Type:</strong> {result.class} / {result.type}
                    </div>
                  </div>
                  <div className="!mt-2">
                    <a
                      href={`https://www.openstreetmap.org/?mlat=${result.lat}&mlon=${result.lon}&zoom=16`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="!text-blue-600 hover:underline"
                    >
                      View on OpenStreetMap →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
      
      <div className="!mt-6 !p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h4 className="font-semibold text-yellow-800 !mb-2">How to use:</h4>
        <ol className="list-decimal list-inside !text-yellow-700 !space-y-1">
          <li>Enter one of your property addresses above</li>
          <li>Click "Test Geocode" to see all possible results</li>
          <li>Check which result has the highest importance score</li>
          <li>Click "View on OpenStreetMap" to verify the location is correct</li>
          <li>If none are correct, try reformatting your address</li>
        </ol>
      </div>
    </div>
  );
};

export default GeocodeDebugger;