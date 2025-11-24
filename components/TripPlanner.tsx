import React, { useState, useEffect, useRef } from 'react';
import { SectionId, RoutePlan } from '../types';
import { generateRoutePlan } from '../services/geminiService';
import { MapPin, Navigation, Loader2, Leaf, Clock, DollarSign, Battery, Map as MapIcon } from 'lucide-react';
import * as L from 'leaflet';

const INDIAN_STATES = [
  "Maharashtra", "Karnataka", "Delhi", "Tamil Nadu", "Gujarat", "Rajasthan", 
  "Uttar Pradesh", "Telangana", "Kerala", "West Bengal", "Andhra Pradesh", 
  "Madhya Pradesh", "Bihar", "Punjab", "Haryana", "Odisha", "Jammu and Kashmir",
  "Goa", "Himachal Pradesh", "Uttarakhand", "Jharkhand", "Chhattisgarh", "Assam",
  "Chandigarh", "Ladakh", "Puducherry"
];

// Leaflet Map Component
const RouteMap: React.FC<{ plan: RoutePlan }> = ({ plan }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize Map only once
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapContainerRef.current).setView([20.5937, 78.9629], 5); // India center

      // Dark Matter Tiles (CartoDB) - Perfect for "Neon Noir" theme
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(mapInstanceRef.current);
    }

    const map = mapInstanceRef.current;
    
    // Clear existing layers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker || layer instanceof L.Polyline || layer instanceof L.CircleMarker) {
        map.removeLayer(layer);
      }
    });

    const latLngs: L.LatLngExpression[] = [];
    const bounds = L.latLngBounds([]);

    // Style helpers
    const createCustomMarker = (color: string) => {
      return L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; box-shadow: 0 0 10px ${color}; border: 2px solid white;"></div>`,
        iconSize: [12, 12],
        iconAnchor: [6, 6]
      });
    };

    // 1. Plot Origin
    if (plan.originCoordinates) {
      const { lat, lng } = plan.originCoordinates;
      const point: L.LatLngExpression = [lat, lng];
      latLngs.push(point);
      bounds.extend(point);
      L.marker(point, { icon: createCustomMarker('#06b6d4') }) // Cyan
        .bindPopup(`<b>Start:</b> ${plan.routeSummary.split(' from ')[1]?.split(' to ')[0] || 'Origin'}`)
        .addTo(map);
    }

    // 2. Plot Stops
    plan.stops.forEach((stop, index) => {
      if (stop.coordinates) {
        const { lat, lng } = stop.coordinates;
        const point: L.LatLngExpression = [lat, lng];
        latLngs.push(point);
        bounds.extend(point);
        
        L.circleMarker(point, {
          radius: 8,
          fillColor: '#d946ef', // Fuchsia
          color: '#fff',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8
        }).bindPopup(`
          <div class="text-sm">
            <strong class="text-fuchsia-400">Stop ${index + 1}</strong><br/>
            ${stop.location}<br/>
            Wait: ${stop.predictedWaitTime}
          </div>
        `).addTo(map);
      }
    });

    // 3. Plot Destination
    if (plan.destinationCoordinates) {
      const { lat, lng } = plan.destinationCoordinates;
      const point: L.LatLngExpression = [lat, lng];
      latLngs.push(point);
      bounds.extend(point);
      L.marker(point, { icon: createCustomMarker('#f59e0b') }) // Amber
        .bindPopup(`<b>Destination:</b> ${plan.routeSummary.split(' to ')[1]?.split(' via ')[0] || 'Destination'}`)
        .addTo(map);
    }

    // 4. Draw Route Line (Dashed)
    if (latLngs.length > 1) {
      L.polyline(latLngs, {
        color: '#22d3ee', // Cyan
        weight: 3,
        opacity: 0.7,
        dashArray: '10, 10',
        lineCap: 'round'
      }).addTo(map);

      map.fitBounds(bounds, { padding: [50, 50] });
    }

  }, [plan]);

  return <div ref={mapContainerRef} className="w-full h-full min-h-[400px] z-0" />;
};

const TripPlanner: React.FC = () => {
  const [origin, setOrigin] = useState('Mumbai');
  const [originState, setOriginState] = useState('Maharashtra');
  const [destination, setDestination] = useState('Pune');
  const [destState, setDestState] = useState('Maharashtra');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<RoutePlan | null>(null);

  const handlePlanTrip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination) return;

    setLoading(true);
    // setPlan(null); // Keep previous plan visible while loading new one? better UX to clear or show loading overlay
    
    try {
      const result = await generateRoutePlan(origin, destination, originState, destState);
      setPlan(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id={SectionId.Routing} className="py-24 bg-dark-950 border-t border-white/5 relative">
      {/* Background Glows - Updated colors */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-cyan-500/10 blur-[80px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-fuchsia-500/10 blur-[80px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">AI Trip Planner</h2>
          <p className="text-gray-400">Experience our Smart Routing engine. Enter a trip to see an optimized charging plan.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Form */}
          <div className="lg:col-span-1">
             <div className="relative p-[2px] rounded-2xl bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 shadow-[0_0_30px_rgba(139,92,246,0.2)] h-full">
              <div className="bg-dark-900 rounded-2xl p-6 h-full flex flex-col justify-center">
                <form onSubmit={handlePlanTrip} className="space-y-6">
                  {/* Origin Section */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Start Location</label>
                    <div className="flex flex-col gap-2">
                      <select 
                        value={originState}
                        onChange={(e) => setOriginState(e.target.value)}
                        className="block w-full px-3 py-3 border border-gray-700 rounded-lg bg-dark-950 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm transition-all"
                      >
                        {INDIAN_STATES.map(state => (
                          <option key={state} value={state}>{state}</option>
                        ))}
                      </select>
                      <div className="relative w-full">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <MapPin className="h-5 w-5 text-cyan-500" />
                        </div>
                        <input
                          type="text"
                          placeholder="City (e.g., Mumbai)"
                          value={origin}
                          onChange={(e) => setOrigin(e.target.value)}
                          className="block w-full pl-10 pr-3 py-3 border border-gray-700 rounded-lg bg-dark-950 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Destination Section */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-fuchsia-400 uppercase tracking-wider">Destination</label>
                    <div className="flex flex-col gap-2">
                      <select 
                        value={destState}
                        onChange={(e) => setDestState(e.target.value)}
                        className="block w-full px-3 py-3 border border-gray-700 rounded-lg bg-dark-950 text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500 text-sm transition-all"
                      >
                        {INDIAN_STATES.map(state => (
                          <option key={state} value={state}>{state}</option>
                        ))}
                      </select>
                      <div className="relative w-full">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Navigation className="h-5 w-5 text-fuchsia-500" />
                        </div>
                        <input
                          type="text"
                          placeholder="City (e.g., Pune)"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                          className="block w-full pl-10 pr-3 py-3 border border-gray-700 rounded-lg bg-dark-950 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center px-6 py-4 border border-transparent text-base font-bold rounded-lg text-white bg-gradient-to-r from-cyan-500 via-violet-600 to-fuchsia-500 hover:from-cyan-400 hover:via-violet-500 hover:to-fuchsia-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5" />
                        Calculating...
                      </>
                    ) : (
                      'Plan Optimized Route'
                    )}
                  </button>
                </form>
              </div>
             </div>
          </div>

          {/* Right Column: Results & Map */}
          <div className="lg:col-span-2">
            {loading && !plan && (
               <div className="h-[500px] flex flex-col items-center justify-center bg-dark-900/50 rounded-2xl border border-white/10 backdrop-blur-sm">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border-4 border-cyan-500/30 animate-ping absolute"></div>
                    <div className="w-16 h-16 rounded-full border-4 border-t-cyan-500 animate-spin"></div>
                  </div>
                  <p className="mt-6 text-cyan-300 animate-pulse">Analyzing Indian Grid Load & Traffic...</p>
               </div>
            )}

            {plan && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Distance</div>
                    <div className="text-xl font-bold text-white">{plan.totalDistance}</div>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Duration</div>
                    <div className="text-xl font-bold text-white">{plan.estimatedDuration}</div>
                  </div>
                  <div className="bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/30">
                    <div className="text-emerald-300 text-xs uppercase tracking-wider mb-1 flex items-center">
                      <Leaf className="w-3 h-3 mr-1" /> CO2 Saved
                    </div>
                    <div className="text-xl font-bold text-emerald-400">{plan.carbonSaved}</div>
                  </div>
                  <div className="bg-cyan-500/10 p-4 rounded-xl border border-cyan-500/30">
                    <div className="text-cyan-300 text-xs uppercase tracking-wider mb-1 flex items-center">
                      <Battery className="w-3 h-3 mr-1" /> Stops
                    </div>
                    <div className="text-xl font-bold text-cyan-400">{plan.stops.length}</div>
                  </div>
                </div>

                {/* Map Container */}
                <div className="h-[400px] rounded-2xl overflow-hidden border border-white/10 shadow-xl relative">
                   <RouteMap plan={plan} />
                   <div className="absolute bottom-4 right-4 bg-dark-950/80 backdrop-blur px-3 py-1 rounded border border-white/10 text-xs text-gray-400 pointer-events-none z-[1000]">
                     Smart Route Visualization
                   </div>
                </div>

                {/* Stops List */}
                <div className="bg-dark-950 rounded-xl border border-white/10 overflow-hidden">
                  <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-white">Suggested Charging Stops</h3>
                    <span className="text-xs text-emerald-300 bg-emerald-900/30 px-2 py-1 rounded border border-emerald-500/30">AI Confidence: 94%</span>
                  </div>
                  <div className="divide-y divide-white/10">
                    {plan.stops.map((stop, idx) => (
                      <div key={idx} className="p-6 hover:bg-white/5 transition-colors">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center">
                              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-cyan-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-sm mr-3 shadow-md shrink-0">
                                {idx + 1}
                              </div>
                              <div>
                                <h4 className="text-white font-medium">{stop.location}</h4>
                                <p className="text-sm text-gray-400">{stop.chargerType}</p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-4 md:gap-8">
                             <div className="flex items-center text-sm text-gray-300">
                                <Clock className="w-4 h-4 mr-2 text-gray-500" />
                                <div>
                                  <div className="text-xs text-gray-500">Wait Time</div>
                                  <span className={stop.predictedWaitTime.includes('0') || stop.predictedWaitTime.includes('<') ? 'text-emerald-400 font-semibold' : 'text-amber-400'}>
                                    {stop.predictedWaitTime}
                                  </span>
                                </div>
                             </div>
                             <div className="flex items-center text-sm text-gray-300">
                                <DollarSign className="w-4 h-4 mr-2 text-gray-500" />
                                <div>
                                  <div className="text-xs text-gray-500">Est. Cost</div>
                                  <span className="font-semibold text-cyan-300">{stop.costEstimate}</span>
                                </div>
                             </div>
                             <div className="flex items-center text-sm text-gray-300">
                                <Battery className="w-4 h-4 mr-2 text-gray-500" />
                                <div>
                                  <div className="text-xs text-gray-500">Duration</div>
                                  <span>{stop.chargeDuration}</span>
                                </div>
                             </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-4 text-center text-sm text-gray-500 italic">
                  * AI-generated route simulation based on {originState} to {destState} data.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TripPlanner;