// import { useQuery } from "@tanstack/react-query";
// import { RideBooking } from "@shared/schema";
// import DashboardNav from "@/components/layout/dashboard-nav";
// import { Card, CardContent } from "@/components/ui/card";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Button } from "@/components/ui/button";
// import { Clock, Car, Shield, Star, Search, MapPin } from "lucide-react";
// import { useState, useCallback } from "react";
// import { useToast } from "@/hooks/use-toast";
// import { PaymentForm } from "@/components/PaymentForm";
// import { StripeProvider } from "@/components/StripeProvider";
// import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
// import { Badge } from "@/components/ui/badge";
// import { generateRides } from "@shared/mockData";
// import { LocationSearch, type Location } from "@/components/ui/location-search";
// import { RideLocationMap } from "@/components/ui/ride-location-map";

// export default function RidesPage() {
//   const { toast } = useToast();
//   const [showPayment, setShowPayment] = useState(false);
//   const [selectedRide, setSelectedRide] = useState<RideBooking | null>(null);
//   const [driverEta, setDriverEta] = useState<string | null>(null);
//   const [pickupLocation, setPickupLocation] = useState<Location | null>(null);
//   const [dropLocation, setDropLocation] = useState<Location | null>(null);

//   const { data: rides, isLoading } = useQuery<RideBooking[]>({
//     queryKey: ["/api/rides"],
//     initialData: generateRides(8),
//   });

//   // Simulate route calculation
//   const calculateRoute = useCallback(() => {
//     if (!pickupLocation || !dropLocation) {
//       toast({
//         title: "Invalid Locations",
//         description: "Please select both pickup and drop-off locations.",
//         variant: "destructive",
//       });
//       return;
//     }

//     // Create a ride booking with the selected locations
//     const newRide = {
//       id: Date.now().toString(),
//       pickupLocation: pickupLocation.description, //Corrected to use actual location
//       dropoffLocation: dropLocation.description, //Corrected to use actual location
//       price: Math.floor(Math.random() * 50) + 30,
//       type: "Standard",
//       status: "available",
//       from: pickupLocation.description,
//       to: dropLocation.description
//     };

//     setSelectedRide(newRide as RideBooking);

//     // Simulate driver ETA calculation
//     const driverMinutes = Math.floor(Math.random() * 6) + 5;
//     setDriverEta(`${driverMinutes} minutes`);
//   }, [pickupLocation, dropLocation, toast]);

//   return (
//     <div className="min-h-screen bg-[#F5F5F5]">
//       <aside className="w-64 border-r bg-white shadow-sm fixed h-full z-10">
//         <DashboardNav />
//       </aside>
//       <main className="ml-64">
//         {/* Hero Search Section */}
//         <div className="bg-[#003580] text-white p-4 sm:p-8">
//           <div className="max-w-6xl mx-auto">
//             <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Book your ride</h1>
//             <p className="text-base sm:text-lg mb-6 sm:mb-8 text-white/90">
//               Safe, reliable rides at great prices
//             </p>

//             <Card className="bg-white shadow-lg border-0">
//               <CardContent className="p-4 sm:p-6">
//                 <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
//                   {/* Pickup Location */}
//                   <div className="md:col-span-5">
//                     <label className="text-sm font-medium text-gray-700 mb-2 block">
//                       Pickup Location
//                     </label>
//                     <LocationSearch
//                       onLocationSelect={setPickupLocation}
//                       placeholder="Enter pickup location"
//                       className="w-full"
//                     />
//                   </div>

//                   {/* Drop-off Location */}
//                   <div className="md:col-span-5">
//                     <label className="text-sm font-medium text-gray-700 mb-2 block">
//                       Drop-off Location
//                     </label>
//                     <LocationSearch
//                       onLocationSelect={setDropLocation}
//                       placeholder="Enter drop-off location"
//                       className="w-full"
//                     />
//                   </div>

//                   {/* Search Button */}
//                   <div className="md:col-span-2">
//                     <label className="text-sm font-medium text-gray-700 mb-2 block">
//                       &nbsp;
//                     </label>
//                     <Button 
//                       className="w-full h-12 bg-[#006CE4] hover:bg-[#003580] text-white text-lg font-semibold"
//                       size="lg"
//                       onClick={calculateRoute}
//                       disabled={!pickupLocation || !dropLocation}
//                     >
//                       <Search className="w-5 h-5 mr-2" />
//                       Search
//                     </Button>
//                   </div>
//                 </div>

//                 {/* Mock Map Visualization */}
//                 {selectedRide && (
//                   <div className="mt-6">
//                     <RideLocationMap ride={selectedRide} />
//                   </div>
//                 )}

//                 {driverEta && (
//                   <div className="mt-4 p-4 bg-green-50 rounded-lg">
//                     <div className="flex items-center gap-2 text-green-700">
//                       <Car className="w-5 h-5" />
//                       <span className="font-medium">
//                         Nearest driver is {driverEta} away
//                       </span>
//                     </div>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           </div>
//         </div>

//         {/* Available Rides */}
//         <div className="max-w-6xl mx-auto p-8">
//           <h2 className="text-2xl font-bold mb-6">Available Vehicles</h2>
//           <div className="grid grid-cols-1 gap-6">
//             {isLoading ? (
//               Array(3).fill(0).map((_, i) => (
//                 <Card key={i} className="border-0 shadow">
//                   <CardContent className="p-6">
//                     <Skeleton className="h-32" />
//                   </CardContent>
//                 </Card>
//               ))
//             ) : (
//               rides?.map((ride) => (
//                 <Card key={ride.id} className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-all duration-300">
//                   <CardContent className="p-0">
//                     <div className="flex">
//                       {/* Car Image */}
//                       <div 
//                         className="relative w-72 bg-cover bg-center"
//                         style={{ 
//                           backgroundImage: `url(https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=300)` 
//                         }}
//                       >
//                         {ride.price < 100 && (
//                           <Badge className="absolute top-4 left-4 bg-green-600">
//                             Special Offer
//                           </Badge>
//                         )}
//                       </div>

//                       {/* Car Details */}
//                       <div className="flex-1 p-6">
//                         <div className="flex justify-between items-start mb-4">
//                           <div>
//                             <h3 className="text-xl font-semibold">{ride.type}</h3>
//                             <p className="text-sm text-gray-500">or similar</p>
//                           </div>
//                           <div className="flex items-center bg-[#003580] text-white px-2 py-1 rounded">
//                             <Star className="w-4 h-4 fill-current" />
//                             <span className="ml-1 font-bold">4.8</span>
//                           </div>
//                         </div>

//                         <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
//                           <Shield className="w-5 h-5 text-green-600" />
//                           <span className="text-green-600 font-medium">Free cancellation</span>
//                         </div>

//                         <div className="flex items-center justify-between mt-6">
//                           <div className="text-right">
//                             <div className="text-2xl font-bold text-[#003580]">
//                               ${ride.price}
//                               <span className="text-sm font-normal text-gray-500 ml-1">per day</span>
//                             </div>
//                             <Dialog
//                               open={showPayment && selectedRide?.id === ride.id}
//                               onOpenChange={(open) => {
//                                 if (!open) {
//                                   setShowPayment(false);
//                                   setSelectedRide(null);
//                                 }
//                               }}
//                             >
//                               <DialogTrigger asChild>
//                                 <Button
//                                   size="lg"
//                                   className="mt-2 bg-[#006CE4] hover:bg-[#003580] text-white"
//                                   onClick={() => {
//                                     setSelectedRide(ride);
//                                     setShowPayment(true);
//                                   }}
//                                 >
//                                   Book Now
//                                 </Button>
//                               </DialogTrigger>
//                               <DialogContent className="sm:max-w-md">
//                                 <StripeProvider 
//                                   amount={ride.price}
//                                   bookingType="ride"
//                                   bookingDetails={{
//                                     ride: {
//                                       type: ride.type,
//                                       from: ride.from,
//                                       to: ride.to,
//                                       price: ride.price,
//                                       id: ride.id
//                                     }
//                                   }}
//                                 >
//                                   <PaymentForm
//                                     amount={ride.price}
//                                     details={{
//                                       ride: {
//                                         type: ride.type,
//                                         from: ride.from,
//                                         to: ride.to,
//                                         price: ride.price,
//                                         id: ride.id
//                                       },
//                                       flight: null,
//                                       hotel: null,
//                                       dining: null,
//                                       passengers: 1
//                                     }}
//                                     bookingType="ride" 
//                                     onSuccess={async () => {
//                                       try {
//                                         const res = await fetch(`/api/rides/${ride.id}/book`, {
//                                           method: "POST",
//                                           credentials: "include",
//                                         });
//                                         if (!res.ok) throw new Error("Booking failed");
//                                         setShowPayment(false);
//                                         setSelectedRide(null);
//                                         toast({
//                                           title: "Booking Successful",
//                                           description: "Your car has been reserved successfully.",
//                                         });
//                                       } catch (error) {
//                                         console.error("Booking error:", error);
//                                         toast({
//                                           title: "Booking Failed",
//                                           description: "Failed to reserve the car. Please try again.",
//                                           variant: "destructive",
//                                         });
//                                       }
//                                     }}
//                                     onCancel={() => {
//                                       setShowPayment(false);
//                                       setSelectedRide(null);
//                                     }}
//                                   />
//                                 </StripeProvider>
//                               </DialogContent>
//                             </Dialog>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               ))
//             )}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }


//old code with cars, data displaying with static


// import { useQuery } from "@tanstack/react-query";
// import { RideBooking } from "@shared/schema";
// import DashboardNav from "@/components/layout/dashboard-nav";
// import { Card, CardContent } from "@/components/ui/card";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Button } from "@/components/ui/button";
// import { Clock, Car, Shield, Star, Search, MapPin } from "lucide-react";
// import { useState, useCallback, useEffect } from "react";
// import { useToast } from "@/hooks/use-toast";
// import { PaymentForm } from "@/components/PaymentForm";
// import { StripeProvider } from "@/components/StripeProvider";
// import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
// import { Badge } from "@/components/ui/badge";
// import { generateRides } from "@shared/mockData";
// import { Input } from "@/components/ui/input";
// import axios from "axios";
// import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
// import "leaflet/dist/leaflet.css";

// // Fix Leaflet marker icons
// import L from "leaflet";
// delete (L.Icon.Default.prototype as any)._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
//   iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
//   shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
// });

// interface Location {
//   description: string;
//   lat?: string;
//   lon?: string;
// }

// interface RouteResponse {
//   pickup: {
//     name: string;
//     lat: string;
//     lon: string;
//   };
//   destination: {
//     name: string;
//     lat: string;
//     lon: string;
//   };
//   distance: {
//     meters: number;
//     kilometers: number;
//   };
//   duration: {
//     seconds: number;
//     minutes: number;
//   };
//   deepLinks: {
//     googleMapsWeb: string;
//     googleMapsApp: string;
//     appleMaps: string;
//     openStreetMap: string;
//   };
// }

// // Extend RideBooking to include coordinates
// interface ExtendedRideBooking extends RideBooking {
//   pickupLat?: string;
//   pickupLon?: string;
//   dropoffLat?: string;
//   dropoffLon?: string;
// }

// // Debounce hook implementation
// function useDebounce<T>(value: T, delay: number): T {
//   const [debouncedValue, setDebouncedValue] = useState<T>(value);

//   useEffect(() => {
//     const handler = setTimeout(() => {
//       setDebouncedValue(value);
//     }, delay);

//     return () => clearTimeout(handler);
//   }, [value, delay]);

//   return debouncedValue;
// }

// // Mock LocationSearch component
// const LocationSearch = ({
//   onLocationSelect,
//   placeholder,
//   className,
// }: {
//   onLocationSelect: (location: Location | null) => void;
//   placeholder: string;
//   className: string;
// }) => {
//   const [query, setQuery] = useState<string>("");
//   const debouncedQuery = useDebounce<string>(query, 300);
//   const [suggestions, setSuggestions] = useState<Location[]>([]);
//   const { toast } = useToast();

//   const fetchSuggestions = useCallback(async () => {
//     if (typeof debouncedQuery !== "string" || !debouncedQuery.trim()) {
//       setSuggestions([]);
//       return;
//     }
//     try {
//       const response = await axios.get(
//         `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(debouncedQuery)}&format=json`
//       );
//       const locations = response.data.map((item: any) => ({
//         description: item.display_name,
//         lat: item.lat,
//         lon: item.lon,
//       }));
//       setSuggestions(locations);
//     } catch (error) {
//       console.error("Location search error:", error);
//       toast({
//         title: "Location Search Failed",
//         description: "Unable to fetch location suggestions.",
//         variant: "destructive",
//       });
//     }
//   }, [debouncedQuery, toast]);

//   useEffect(() => {
//     fetchSuggestions();
//   }, [debouncedQuery, fetchSuggestions]);

//   return (
//     <div className={className}>
//       <Input
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         placeholder={placeholder}
//         className="w-full"
//       />
//       {suggestions.length > 0 && (
//         <ul className="absolute z-10 bg-white border rounded shadow-lg mt-1 max-h-60 overflow-auto">
//           {suggestions.map((suggestion, index) => (
//             <li
//               key={index}
//               className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//               onClick={() => {
//                 onLocationSelect(suggestion);
//                 setQuery(suggestion.description);
//                 setSuggestions([]);
//               }}
//             >
//               {suggestion.description}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// // Mock RideLocationMap component
// const RideLocationMap = ({ ride }: { ride: ExtendedRideBooking }) => {
//   const pickupLat = parseFloat(ride.pickupLat || "0");
//   const pickupLon = parseFloat(ride.pickupLon || "0");
//   const dropoffLat = parseFloat(ride.dropoffLat || "0");
//   const dropoffLon = parseFloat(ride.dropoffLon || "0");

//   // Skip rendering if coordinates are invalid
//   if (!pickupLat || !pickupLon || !dropoffLat || !dropoffLon || isNaN(pickupLat) || isNaN(pickupLon) || isNaN(dropoffLat) || isNaN(dropoffLon)) {
//     return <div className="p-4 bg-gray-100 rounded-lg">Map unavailable: Invalid coordinates</div>;
//   }

//   const bounds: [number, number][] = [
//     [pickupLat, pickupLon],
//     [dropoffLat, dropoffLon],
//   ];

//   return (
//     <div className="h-64 w-full rounded-lg overflow-hidden">
//       <MapContainer
//         bounds={bounds}
//         boundsOptions={{ padding: [50, 50] }}
//         style={{ height: "100%", width: "100%" }}
//       >
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//         />
//         <Marker position={[pickupLat, pickupLon]} />
//         <Marker position={[dropoffLat, dropoffLon]} />
//         <Polyline positions={bounds} color="blue" />
//       </MapContainer>
//     </div>
//   );
// };

// export default function RidesPage() {
//   const { toast } = useToast();
//   const [showPayment, setShowPayment] = useState(false);
//   const [selectedRide, setSelectedRide] = useState<ExtendedRideBooking | null>(null);
//   const [driverEta, setDriverEta] = useState<string | null>(null);
//   const [pickupLocation, setPickupLocation] = useState<Location | null>(null);
//   const [dropLocation, setDropLocation] = useState<Location | null>(null);
//   const [routeDetails, setRouteDetails] = useState<RouteResponse | null>(null);
//   const [isLoadingRoute, setIsLoadingRoute] = useState(false);

//   const { data: rides, isLoading } = useQuery<RideBooking[]>({
//     queryKey: ["/api/rides"],
//     initialData: generateRides(8),
//   });

//   // Fetch route details from backend
//   const calculateRoute = useCallback(async () => {
//     if (!pickupLocation?.description?.trim() || !dropLocation?.description?.trim()) {
//       console.warn("Invalid locations:", { pickupLocation, dropLocation });
//       toast({
//         title: "Invalid Locations",
//         description: "Please select valid pickup and drop-off locations.",
//         variant: "destructive",
//       });
//       return;
//     }

//     setIsLoadingRoute(true);
//     try {
//       const payload = {
//         pickup: pickupLocation.description.trim(),
//         destination: dropLocation.description.trim(),
//       };
//       console.log("Sending API request with payload:", payload);
//       const response = await fetch("/api/rides", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         console.error("API error:", errorData);
//         throw new Error(errorData.error || "Failed to fetch route details");
//       }

//       const data: RouteResponse = await response.json();
//       console.log("API response:", data);
//       setRouteDetails(data);

//       // Create a mock ride booking with coordinates
//       const newRide: ExtendedRideBooking = {
//         id: Date.now().toString(),
//         pickupLocation: data.pickup.name,
//         dropoffLocation: data.destination.name,
//         price: Math.floor(Math.random() * 50) + 30,
//         type: "Standard",
//         status: "available",
//         from: data.pickup.name,
//         to: data.destination.name,
//         pickupLat: data.pickup.lat,
//         pickupLon: data.pickup.lon,
//         dropoffLat: data.destination.lat,
//         dropoffLon: data.destination.lon,
//       };
//       setSelectedRide(newRide);

//       // Simulate driver ETA
//       const driverMinutes = Math.floor(Math.random() * 6) + 5;
//       setDriverEta(`${driverMinutes} minutes`);
//     } catch (error) {
//       console.error("Route calculation error:", error);
//       toast({
//         title: "Route Calculation Failed",
//         description: "Unable to fetch route details. Please try again.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoadingRoute(false);
//     }
//   }, [pickupLocation, dropLocation, toast]);

//   return (
//     <div className="min-h-screen bg-[#F5F5F5]">
//       <aside className="w-64 border-r bg-white shadow-sm fixed h-full z-10">
//         <DashboardNav />
//       </aside>
//       <main className="ml-64">
//         {/* Hero Search Section */}
//         <div className="bg-[#003580] text-white p-4 sm:p-8">
//           <div className="max-w-6xl mx-auto">
//             <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Book your ride</h1>
//             <p className="text-base sm:text-lg mb-6 sm:mb-8 text-white/90">
//               Safe, reliable rides at great prices
//             </p>

//             <Card className="bg-white shadow-lg border-0">
//               <CardContent className="p-4 sm:p-6">
//                 <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
//                   {/* Pickup Location */}
//                   <div className="md:col-span-5 relative">
//                     <label className="text-sm font-medium text-gray-700 mb-2 block">
//                       Pickup Location
//                     </label>
//                     <LocationSearch
//                       onLocationSelect={setPickupLocation}
//                       placeholder="Enter pickup location (e.g., Vijayawada Alankar Theatre)"
//                       className="w-full"
//                     />
//                   </div>

//                   {/* Drop-off Location */}
//                   <div className="md:col-span-5 relative">
//                     <label className="text-sm font-medium text-gray-700 mb-2 block">
//                       Drop-off Location
//                     </label>
//                     <LocationSearch
//                       onLocationSelect={setDropLocation}
//                       placeholder="Enter drop-off location (e.g., Gunadala, Vijayawada)"
//                       className="w-full"
//                     />
//                   </div>

//                   {/* Search Button */}
//                   <div className="md:col-span-2">
//                     <label className="text-sm font-medium text-gray-700 mb-2 block">
//                       &nbsp;
//                     </label>
//                     <Button
//                       className="w-full h-12 bg-[#006CE4] hover:bg-[#003580] text-white text-lg font-semibold"
//                       size="lg"
//                       onClick={calculateRoute}
//                       disabled={!pickupLocation?.description?.trim() || !dropLocation?.description?.trim() || isLoadingRoute}
//                     >
//                       <Search className="w-5 h-5 mr-2" />
//                       {isLoadingRoute ? "Searching..." : "Search"}
//                     </Button>
//                   </div>
//                 </div>

//                 {/* Route Details */}
//                 {routeDetails && (
//                   <div className="mt-6 p-4 bg-gray-50 rounded-lg">
//                     <h3 className="text-lg font-semibold mb-2">Route Details</h3>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                       <div className="flex items-center gap-2">
//                         <MapPin className="w-5 h-5 text-gray-600" />
//                         <span>
//                           <strong>Pickup:</strong> {routeDetails.pickup.name}
//                         </span>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <MapPin className="w-5 h-5 text-gray-600" />
//                         <span>
//                           <strong>Destination:</strong> {routeDetails.destination.name}
//                         </span>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <Car className="w-5 h-5 text-gray-600" />
//                         <span>
//                           <strong>Distance:</strong> {routeDetails.distance.kilometers} km (
//                           {routeDetails.distance.meters} m)
//                         </span>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <Clock className="w-5 h-5 text-gray-600" />
//                         <span>
//                           <strong>Duration:</strong> {routeDetails.duration.minutes} min (
//                           {routeDetails.duration.seconds} s)
//                         </span>
//                       </div>
//                     </div>
//                     <div className="mt-4">
//                       <h4 className="text-sm font-medium text-gray-700 mb-2">Navigate with:</h4>
//                       <div className="flex gap-2 flex-wrap">
//                         <a
//                           href={routeDetails.deepLinks.googleMapsWeb}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="text-blue-600 hover:underline"
//                         >
//                           Google Maps (Web)
//                         </a>
//                         <a
//                           href={routeDetails.deepLinks.googleMapsApp}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="text-blue-600 hover:underline"
//                         >
//                           Google Maps (App)
//                         </a>
//                         <a
//                           href={routeDetails.deepLinks.appleMaps}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="text-blue-600 hover:underline"
//                         >
//                           Apple Maps
//                         </a>
//                         <a
//                           href={routeDetails.deepLinks.openStreetMap}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="text-blue-600 hover:underline"
//                         >
//                           OpenStreetMap
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {/* Map Visualization */}
//                 {selectedRide && (
//                   <div className="mt-6">
//                     <RideLocationMap ride={selectedRide} />
//                   </div>
//                 )}

//                 {driverEta && (
//                   <div className="mt-4 p-4 bg-green-50 rounded-lg">
//                     <div className="flex items-center gap-2 text-green-700">
//                       <Car className="w-5 h-5" />
//                       <span className="font-medium">
//                         Nearest driver is {driverEta} away
//                       </span>
//                     </div>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           </div>
//         </div>

//         {/* Available Rides */}
//         <div className="max-w-6xl mx-auto p-8">
//           <h2 className="text-2xl font-bold mb-6">Available Vehicles</h2>
//           <div className="grid grid-cols-1 gap-6">
//             {isLoading ? (
//               Array(3)
//                 .fill(0)
//                 .map((_, i) => (
//                   <Card key={i} className="border-0 shadow">
//                     <CardContent className="p-6">
//                       <Skeleton className="h-32" />
//                     </CardContent>
//                   </Card>
//                 ))
//             ) : (
//               rides?.map((ride) => (
//                 <Card
//                   key={ride.id}
//                   className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-all duration-300"
//                 >
//                   <CardContent className="p-0">
//                     <div className="flex">
//                       {/* Car Image */}
//                       <div
//                         className="relative w-72 bg-cover bg-center"
//                         style={{
//                           backgroundImage: `url(https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=300)`,
//                         }}
//                       >
//                         {ride.price < 100 && (
//                           <Badge className="absolute top-4 left-4 bg-green-600">
//                             Special Offer
//                           </Badge>
//                         )}
//                       </div>

//                       {/* Car Details */}
//                       <div className="flex-1 p-6">
//                         <div className="flex justify-between items-start mb-4">
//                           <div>
//                             <h3 className="text-xl font-semibold">{ride.type}</h3>
//                             <p className="text-sm text-gray-500">or similar</p>
//                           </div>
//                           <div className="flex items-center bg-[#003580] text-white px-2 py-1 rounded">
//                             <Star className="w-4 h-4 fill-current" />
//                             <span className="ml-1 font-bold">4.8</span>
//                           </div>
//                         </div>

//                         <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
//                           <Shield className="w-5 h-5 text-green-600" />
//                           <span className="text-green-600 font-medium">Free cancellation</span>
//                         </div>

//                         <div className="flex items-center justify-between mt-6">
//                           <div className="text-right">
//                             <div className="text-2xl font-bold text-[#003580]">
//                               ${ride.price}
//                               <span className="text-sm font-normal text-gray-500 ml-1">
//                                 per day
//                               </span>
//                             </div>
//                             <Dialog
//                               open={showPayment && selectedRide?.id === ride.id}
//                               onOpenChange={(open) => {
//                                 if (!open) {
//                                   setShowPayment(false);
//                                   setSelectedRide(null);
//                                 }
//                               }}
//                             >
//                               <DialogTrigger asChild>
//                                 <Button
//                                   size="lg"
//                                   className="mt-2 bg-[#006CE4] hover:bg-[#003580] text-white"
//                                   onClick={() => {
//                                     setSelectedRide(ride);
//                                     setShowPayment(true);
//                                   }}
//                                 >
//                                   Book Now
//                                 </Button>
//                               </DialogTrigger>
//                               <DialogContent className="sm:max-w-md">
//                                 <StripeProvider
//                                   amount={ride.price}
//                                   bookingType="ride"
//                                   bookingDetails={{
//                                     ride: {
//                                       type: ride.type,
//                                       from: ride.from,
//                                       to: ride.to,
//                                       price: ride.price,
//                                       id: ride.id,
//                                     },
//                                   }}
//                                 >
//                                   <PaymentForm
//                                     amount={ride.price}
//                                     details={{
//                                       ride: {
//                                         type: ride.type,
//                                         from: ride.from,
//                                         to: ride.to,
//                                         price: ride.price,
//                                         id: ride.id,
//                                       },
//                                       flight: null,
//                                       hotel: null,
//                                       dining: null,
//                                       passengers: 1,
//                                     }}
//                                     bookingType="ride"
//                                     onSuccess={async () => {
//                                       try {
//                                         const res = await fetch(`/api/rides/${ride.id}/book`, {
//                                           method: "POST",
//                                           credentials: "include",
//                                         });
//                                         if (!res.ok) throw new Error("Booking failed");
//                                         setShowPayment(false);
//                                         setSelectedRide(null);
//                                         toast({
//                                           title: "Booking Successful",
//                                           description: "Your car has been reserved successfully.",
//                                         });
//                                       } catch (error) {
//                                         console.error("Booking error:", error);
//                                         toast({
//                                           title: "Booking Failed",
//                                           description: "Failed to reserve the car. Please try again.",
//                                           variant: "destructive",
//                                         });
//                                       }
//                                     }}
//                                     onCancel={() => {
//                                       setShowPayment(false);
//                                       setSelectedRide(null);
//                                     }}
//                                   />
//                                 </StripeProvider>
//                               </DialogContent>
//                             </Dialog>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               ))
//             )}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }


import { useQuery } from "@tanstack/react-query";
import { RideBooking } from "@shared/schema";
import DashboardNav from "@/components/layout/dashboard-nav";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Clock, Car, Shield, Star, Search, MapPin } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge"; // Added missing import
import axios from "axios";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Fix Leaflet marker icons
import L from "leaflet";
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface Location {
  description: string;
  lat?: string;
  lon?: string;
}

interface RouteResponse {
  pickup: {
    name: string;
    lat: string;
    lon: string;
  };
  destination: {
    name: string;
    lat: string;
    lon: string;
  };
  distance: {
    meters: number;
    kilometers: number;
  };
  duration: {
    seconds: number;
    minutes: number;
  };
  deepLinks: {
    googleMapsWeb: string;
    googleMapsApp: string;
    appleMaps: string;
    openStreetMap: string;
  };
  ridingLinks: {
    ola: string;
    uber: string;
  };
}

// Extend RideBooking to include coordinates and vendor info
interface ExtendedRideBooking extends RideBooking {
  pickupLat?: string;
  pickupLon?: string;
  dropoffLat?: string;
  dropoffLon?: string;
  vendor?: string;
  deepLink?: string;
}

// Debounce hook implementation
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

// Mock LocationSearch component
const LocationSearch = ({
  onLocationSelect,
  placeholder,
  className,
}: {
  onLocationSelect: (location: Location | null) => void;
  placeholder: string;
  className: string;
}) => {
  const [query, setQuery] = useState<string>("");
  const debouncedQuery = useDebounce<string>(query, 300);
  const [suggestions, setSuggestions] = useState<Location[]>([]);
  const { toast } = useToast();

  const fetchSuggestions = useCallback(async () => {
    if (typeof debouncedQuery !== "string" || !debouncedQuery.trim()) {
      setSuggestions([]);
      return;
    }
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(debouncedQuery)}&format=json`
      );
      const locations = response.data.map((item: any) => ({
        description: item.display_name,
        lat: item.lat,
        lon: item.lon,
      }));
      setSuggestions(locations);
    } catch (error) {
      console.error("Location search error:", error);
      toast({
        title: "Location Search Failed",
        description: "Unable to fetch location suggestions.",
        variant: "destructive",
      });
    }
  }, [debouncedQuery, toast]);

  useEffect(() => {
    fetchSuggestions();
  }, [debouncedQuery, fetchSuggestions]);

  return (
    <div className={className}>
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full"
      />
      {suggestions.length > 0 && (
        <ul className="absolute z-10 bg-white border rounded shadow-lg mt-1 max-h-60 overflow-auto">
          {suggestions.map((suggestion, index) => (
            <li
              key={index}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                onLocationSelect(suggestion);
                setQuery(suggestion.description);
                setSuggestions([]);
              }}
            >
              {suggestion.description}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// Mock RideLocationMap component
const RideLocationMap = ({ ride }: { ride: ExtendedRideBooking }) => {
  const pickupLat = parseFloat(ride.pickupLat || "0");
  const pickupLon = parseFloat(ride.pickupLon || "0");
  const dropoffLat = parseFloat(ride.dropoffLat || "0");
  const dropoffLon = parseFloat(ride.dropoffLon || "0");

  // Skip rendering if coordinates are invalid
  if (!pickupLat || !pickupLon || !dropoffLat || !dropoffLon || isNaN(pickupLat) || isNaN(pickupLon) || isNaN(dropoffLat) || isNaN(dropoffLon)) {
    return <div className="p-4 bg-gray-100 rounded-lg">Map unavailable: Invalid coordinates</div>;
  }

  const bounds: [number, number][] = [
    [pickupLat, pickupLon],
    [dropoffLat, dropoffLon],
  ];

  return (
    <div className="h-64 w-full rounded-lg overflow-hidden">
      <MapContainer
        bounds={bounds}
        boundsOptions={{ padding: [50, 50] }}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={[pickupLat, pickupLon]} />
        <Marker position={[dropoffLat, dropoffLon]} />
        <Polyline positions={bounds} color="blue" />
      </MapContainer>
    </div>
  );
};

export default function RidesPage() {
  const { toast } = useToast();
  const [pickupLocation, setPickupLocation] = useState<Location | null>(null);
  const [dropLocation, setDropLocation] = useState<Location | null>(null);
  const [routeDetails, setRouteDetails] = useState<RouteResponse | null>(null);
  const [isLoadingRoute, setIsLoadingRoute] = useState(false);
  const [selectedRide, setSelectedRide] = useState<ExtendedRideBooking | null>(null);

  // Fetch route details from backend
  const calculateRoute = useCallback(async () => {
    if (!pickupLocation?.description?.trim() || !dropLocation?.description?.trim()) {
      console.warn("Invalid locations:", { pickupLocation, dropLocation });
      toast({
        title: "Invalid Locations",
        description: "Please select valid pickup and drop-off locations.",
        variant: "destructive",
      });
      return;
    }

    setIsLoadingRoute(true);
    try {
      const payload = {
        pickup: pickupLocation.description.trim(),
        destination: dropLocation.description.trim(),
      };
      console.log("Sending API request with payload:", payload);
      const response = await fetch("/api/rides", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("API error:", errorData);
        throw new Error(errorData.error || "Failed to fetch route details");
      }

      const data: RouteResponse = await response.json();
      console.log("API response:", data);
      setRouteDetails(data);

      // Create a mock ride booking with coordinates
      const newRide: ExtendedRideBooking = {
        id: Date.now().toString(),
        pickupLocation: data.pickup.name,
        dropoffLocation: data.destination.name,
        price: Math.floor(Math.random() * 50) + 30,
        type: "Standard",
        status: "available",
        from: data.pickup.name,
        to: data.destination.name,
        pickupLat: data.pickup.lat,
        pickupLon: data.pickup.lon,
        dropoffLat: data.destination.lat,
        dropoffLon: data.destination.lon,
      };
      setSelectedRide(newRide);

    } catch (error) {
      console.error("Route calculation error:", error);
      toast({
        title: "Route Calculation Failed",
        description: "Unable to fetch route details. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoadingRoute(false);
    }
  }, [pickupLocation, dropLocation, toast]);

  // Generate vendor data from ridingLinks
  const vendors: ExtendedRideBooking[] = routeDetails?.ridingLinks
    ? [
        {
          id: "ola",
          pickupLocation: routeDetails.pickup.name,
          dropoffLocation: routeDetails.destination.name,
          price: Math.floor(Math.random() * 50) + 30, // Mock price
          type: "Ride",
          status: "available",
          from: routeDetails.pickup.name,
          to: routeDetails.destination.name,
          pickupLat: routeDetails.pickup.lat,
          pickupLon: routeDetails.pickup.lon,
          dropoffLat: routeDetails.destination.lat,
          dropoffLon: routeDetails.destination.lon,
          vendor: "Ola",
          deepLink: routeDetails.ridingLinks.ola,
        },
        {
          id: "uber",
          pickupLocation: routeDetails.pickup.name,
          dropoffLocation: routeDetails.destination.name,
          price: Math.floor(Math.random() * 50) + 30, // Mock price
          type: "Ride",
          status: "available",
          from: routeDetails.pickup.name,
          to: routeDetails.destination.name,
          pickupLat: routeDetails.pickup.lat,
          pickupLon: routeDetails.pickup.lon,
          dropoffLat: routeDetails.destination.lat,
          dropoffLon: routeDetails.destination.lon,
          vendor: "Uber",
          deepLink: routeDetails.ridingLinks.uber,
        },
      ]
    : [];

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <aside className="w-64 border-r bg-white shadow-sm fixed h-full z-10">
        <DashboardNav />
      </aside>
      <main className="ml-64">
        {/* Hero Search Section */}
        <div className="bg-[#003580] text-white p-4 sm:p-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Book your ride</h1>
            <p className="text-base sm:text-lg mb-6 sm:mb-8 text-white/90">
              Safe, reliable rides at great prices
            </p>

            <Card className="bg-white shadow-lg border-0">
              <CardContent className="p-4 sm:p-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Pickup Location */}
                  <div className="md:col-span-5 relative">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Pickup Location
                    </label>
                    <LocationSearch
                      onLocationSelect={setPickupLocation}
                      placeholder="Enter pickup location"
                      className="w-full"
                    />
                  </div>

                  {/* Drop-off Location */}
                  <div className="md:col-span-5 relative">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Drop-off Location
                    </label>
                    <LocationSearch
                      onLocationSelect={setDropLocation}
                      placeholder="Enter drop-off location"
                      className="w-full"
                    />
                  </div>

                  {/* Search Button */}
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      &nbsp;
                    </label>
                    <Button
                      className="w-full h-12 bg-[#006CE4] hover:bg-[#003580] text-white text-lg font-semibold"
                      size="lg"
                      onClick={calculateRoute}
                      disabled={!pickupLocation?.description?.trim() || !dropLocation?.description?.trim() || isLoadingRoute}
                    >
                      <Search className="w-5 h-5 mr-2" />
                      {isLoadingRoute ? "Searching..." : "Search"}
                    </Button>
                  </div>
                </div>

                {/* Route Details */}
                {routeDetails && (
                  <div className="mt-6">
                    {/* Sticky Map */}
                    {selectedRide && (
                      <div className="sticky top-0 z-20 bg-white rounded-lg shadow-md mb-6">
                        <RideLocationMap ride={selectedRide} />
                      </div>
                    )}

                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h3 className="text-lg font-semibold mb-2">Route Details</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-gray-600" />
                          <span>
                            <strong>Pickup:</strong> {routeDetails.pickup.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-gray-600" />
                          <span>
                            <strong>Destination:</strong> {routeDetails.destination.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Car className="w-5 h-5 text-gray-600" />
                          <span>
                            <strong>Distance:</strong> {routeDetails.distance.kilometers} km (
                            {routeDetails.distance.meters} m)
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-5 h-5 text-gray-600" />
                          <span>
                            <strong>Duration:</strong> {routeDetails.duration.minutes} min (
                            {routeDetails.duration.seconds} s)
                          </span>
                        </div>
                      </div>
                      {/* <div className="mt-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Navigation Apps:</h4>
                        <div className="flex gap-2 flex-wrap">
                          <a
                            href={routeDetails.deepLinks.googleMapsWeb}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            Google Maps (Web)
                          </a>
                          <a
                            href={routeDetails.deepLinks.googleMapsApp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            Google Maps (App)
                          </a>
                          <a
                            href={routeDetails.deepLinks.appleMaps}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            Apple Maps
                          </a>
                          <a
                            href={routeDetails.deepLinks.openStreetMap}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            OpenStreetMap
                          </a>
                        </div>
                        <h4 className="text-sm font-medium text-gray-700 mt-4 mb-2">Ride-Hailing Apps:</h4>
                        <div className="flex gap-2 flex-wrap">
                          <a
                            href={routeDetails.ridingLinks.ola}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            Ola
                          </a>
                          <a
                            href={routeDetails.ridingLinks.uber}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            Uber
                          </a>
                        </div>
                      </div> */}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/*Booking Partners */}
        <div className="max-w-6xl mx-auto p-8">
          <h2 className="text-2xl font-bold mb-6">Booking Partners</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {isLoadingRoute ? (
              Array(2)
                .fill(0)
                .map((_, i) => (
                  <Card key={i} className="border-0 shadow">
                    <CardContent className="p-6">
                      <Skeleton className="h-32" />
                    </CardContent>
                  </Card>
                ))
            ) : vendors.length > 0 ? (
              vendors.map((vendor) => (
                <Card
                  key={vendor.id}
                  className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <CardContent className="p-0">
                    <div className="flex">
                      {/* Vendor Image */}
                      <div
                        className="relative w-48 sm:w-72 bg-cover bg-center"
                        style={{
                          backgroundImage: `url(${
                            vendor.vendor === "Ola"
                              ? "https://images.unsplash.com/photo-1595878715977-2e9f49b1e95c?auto=format&fit=crop&q=80&w=300"
                              : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=300"
                          })`,
                        }}
                      >
                        <Badge className="absolute top-4 left-4 bg-green-600">
                          Available
                        </Badge>
                      </div>

                      {/* Vendor Details */}
                      <div className="flex-1 p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-semibold">{vendor.vendor}</h3>
                            <p className="text-sm text-gray-500">Ride-hailing service</p>
                          </div>
                          <div className="flex items-center bg-[#003580] text-white px-2 py-1 rounded">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="ml-1 font-bold">
                              {vendor.vendor === "Ola" ? "4.5" : "4.7"}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                          <Shield className="w-5 h-5 text-green-600" />
                          <span className="text-green-600 font-medium">Reliable Service</span>
                        </div>

                        <div className="flex items-center justify-between mt-6">
                          <div className="text-right">
                            <div className="text-2xl font-bold text-[#003580]">
                              ${vendor.price}
                              <span className="text-sm font-normal text-gray-500 ml-1">
                                estimated
                              </span>
                            </div>
                            <a
                              href={vendor.deepLink}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Button
                                size="lg"
                                className="mt-2 bg-[#006CE4] hover:bg-[#003580] text-white"
                              >
                                Select
                              </Button>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-gray-500">No vendors available. Please search for a route.</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}