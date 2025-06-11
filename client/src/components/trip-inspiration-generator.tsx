// import { useState } from 'react';
// import axios from 'axios';
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";
// import { Separator } from "@/components/ui/separator";
// import { Badge } from "@/components/ui/badge";
// import { Skeleton } from "@/components/ui/skeleton";
// import { useToast } from "@/hooks/use-toast";
// import { Sparkles, ChevronDown, ChevronUp } from "lucide-react";

// interface TripInspiration {
//   destination: string;
//   description: string;
//   activities: string[];
//   budget: {
//     currency: string;
//     range: {
//       min: number;
//       max: number;
//     };
//     perDay: number;
//   };
//   bestTimeToVisit: string[];
//   transportationOptions: string[];
//   accommodationSuggestions: string[];
//   localCuisine: string[];
//   culturalTips: string[];
//   imageUrl: string;
// }

// type CategoryType = 'beach' | 'mountain' | 'city' | 'culture' | 'adventure' | 'food' | 'wellness' | 'nature' | 'history' | 'luxury';

// const TripInspirationGenerator = () => {
//   const [isLoading, setIsLoading] = useState(false);
//   const [inspirations, setInspirations] = useState<TripInspiration[]>([]);
//   const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);
//   const [expandedCards, setExpandedCards] = useState<{ [key: string]: boolean }>({});
//   const { toast } = useToast();

//   const categories: { value: CategoryType, label: string, emoji: string }[] = [
//     { value: 'beach', label: 'Beach', emoji: '🏖️' },
//     { value: 'mountain', label: 'Mountain', emoji: '⛰️' },
//     { value: 'city', label: 'City', emoji: '🏙️' },
//     { value: 'culture', label: 'Culture', emoji: '🏛️' },
//     { value: 'adventure', label: 'Adventure', emoji: '🧗' },
//     { value: 'food', label: 'Food', emoji: '🍲' },
//     { value: 'wellness', label: 'Wellness', emoji: '🧘' },
//     { value: 'nature', label: 'Nature', emoji: '🌳' },
//     { value: 'history', label: 'History', emoji: '🏺' },
//     { value: 'luxury', label: 'Luxury', emoji: '✨' }
//   ];

//   const generateRandomTrip = async (category?: CategoryType) => {
//     setIsLoading(true);
//     setInspirations([]);
//     setExpandedCards({});
    
//     try {
//       const params = category ? { category } : {};
//       const response = await axios.get<TripInspiration[]>('/api/trip-inspiration/random', { params });
//       setInspirations(response.data);
      
//       response.data.forEach((inspiration) => {
//         console.log('Trip inspiration generated:', inspiration.destination);
//       });
//     } catch (error) {
//       console.error('Error generating trip inspirations:', error);
//       toast({
//         title: "Error",
//         description: "Failed to generate trip inspirations. Please try again.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const toggleCardExpansion = (destination: string) => {
//     setExpandedCards((prev) => ({
//       ...prev,
//       [destination]: !prev[destination]
//     }));
//   };

//   return (
//     <div className="w-full max-w-7xl mx-auto px-4 py-8">
//       <div className="flex justify-between items-center mb-8">
//         <div className="text-center flex-1">
//           <h2 className="text-3xl font-bold mb-2 flex items-center justify-center">
//             <Sparkles className="h-6 w-6 mr-2 text-yellow-500" />
//             One-Click Trip Inspiration
//             <Sparkles className="h-6 w-6 ml-2 text-yellow-500" />
//           </h2>
//           <p className="text-muted-foreground">
//             Discover your next adventure with a single click or refine by category
//           </p>
//         </div>
//         {inspirations.length > 0 && (
//           <div className="flex gap-2">
//             <Button 
//               variant="outline" 
//               onClick={() => {
//                 setInspirations([]);
//                 setExpandedCards({});
//               }}
//             >
//               Clear
//             </Button>
//             <Button 
//               onClick={() => generateRandomTrip(selectedCategory)}
//               disabled={isLoading}
//             >
//               Generate More
//             </Button>
//           </div>
//         )}
//       </div>

//       <div className="flex flex-wrap justify-center gap-2 mb-8">
//         {categories.map((category) => (
//           <Button
//             key={category.value}
//             variant={selectedCategory === category.value ? "default" : "outline"}
//             className="flex items-center gap-1"
//             onClick={() => {
//               setSelectedCategory(category.value);
//               generateRandomTrip(category.value);
//             }}
//           >
//             <span>{category.emoji}</span>
//             <span>{category.label}</span>
//           </Button>
//         ))}
//       </div>

//       <div className="flex justify-center mb-8">
//         <Button 
//           size="lg" 
//           onClick={() => {
//             setSelectedCategory(null);
//             generateRandomTrip();
//           }}
//           disabled={isLoading}
//           className="relative overflow-hidden group"
//         >
//           <span className="relative z-10">
//             {isLoading ? "Generating Inspirations..." : "Surprise Me!"}
//           </span>
//           <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
//         </Button>
//       </div>

//       {isLoading ? (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {[...Array(3)].map((_, index) => (
//             <Card key={index} className="w-full">
//               <CardHeader>
//                 <Skeleton className="h-8 w-[250px] mb-2" />
//                 <Skeleton className="h-4 w-full" />
//                 <Skeleton className="h-4 w-3/4" />
//               </CardHeader>
//               <CardContent>
//                 <Skeleton className="h-[200px] w-full mb-4" />
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <Skeleton className="h-6 w-[100px] mb-2" />
//                     <Skeleton className="h-4 w-full mb-2" />
//                     <Skeleton className="h-4 w-full mb-2" />
//                     <Skeleton className="h-4 w-3/4" />
//                   </div>
//                   <div>
//                     <Skeleton className="h-6 w-[100px] mb-2" />
//                     <Skeleton className="h-4 w-full mb-2" />
//                     <Skeleton className="h-4 w-full mb-2" />
//                     <Skeleton className="h-4 w-3/4" />
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       ) : inspirations.length > 0 ? (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {inspirations.map((inspiration) => (
//             <Card key={inspiration.destination} className="w-full flex flex-col">
//               <div className="relative h-[250px] overflow-hidden rounded-t-lg">
//                 <img 
//                   src={inspiration.imageUrl} 
//                   alt={inspiration.destination} 
//                   className="w-full h-full object-cover"
//                 />
//                 <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
//                   <h3 className="text-2xl font-bold text-white">{inspiration.destination}</h3>
//                 </div>
//               </div>
//               <CardHeader className="flex-1">
//                 <CardDescription className="text-lg">{inspiration.description}</CardDescription>
//               </CardHeader>
//               {expandedCards[inspiration.destination] && (
//                 <>
//                   <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div>
//                       <h4 className="font-semibold text-lg mb-2">Activities</h4>
//                       <ul className="space-y-2">
//                         {inspiration.activities.map((activity, idx) => (
//                           <li key={idx} className="flex items-center gap-2">
//                             <span className="text-base leading-tight">•</span>
//                             <span className="text-base">{activity}</span>
//                           </li>
//                         ))}
//                       </ul>

//                       <h4 className="font-semibold text-lg mt-4 mb-2">Budget</h4>
//                       <div className="space-y-1">
//                         <p>
//                           <span className="font-medium">Range:</span> {inspiration.budget.currency} {inspiration.budget.range.min.toLocaleString()} - {inspiration.budget.range.max.toLocaleString()}
//                         </p>
//                         <p>
//                           <span className="font-medium">Per Day:</span> ~{inspiration.budget.currency} {inspiration.budget.perDay.toLocaleString()}
//                         </p>
//                       </div>

//                       <h4 className="font-semibold text-lg mt-4 mb-2">Best Time to Visit</h4>
//                       <div className="flex flex-wrap gap-2">
//                         {inspiration.bestTimeToVisit.map((time, idx) => (
//                           <Badge key={idx} variant="outline">{time}</Badge>
//                         ))}
//                       </div>
//                     </div>
                    
//                     <div>
//                       <h4 className="font-semibold text-lg mb-2">Accommodations</h4>
//                       <ul className="space-y-2">
//                         {inspiration.accommodationSuggestions.map((accommodation, idx) => (
//                           <li key={idx} className="flex items-center gap-2">
//                             <span className="text-base leading-tight">•</span>
//                             <span className="text-base">{accommodation}</span>
//                           </li>
//                         ))}
//                       </ul>

//                       <h4 className="font-semibold text-lg mt-4 mb-2">Local Cuisine</h4>
//                       <ul className="space-y-2">
//                         {inspiration.localCuisine.map((cuisine, idx) => (
//                           <li key={idx} className="flex items-center gap-2">
//                             <span className="text-base leading-tight">•</span>
//                             <span className="text-base">{cuisine}</span>
//                           </li>
//                         ))}
//                       </ul>

//                       <h4 className="font-semibold text-lg mt-4 mb-2">Cultural Tips</h4>
//                       <ul className="space-y-2">
//                         {inspiration.culturalTips.map((tip, idx) => (
//                           <li key={idx} className="flex items-center gap-2">
//                             <span className="text-base leading-tight">•</span>
//                             <span className="text-base">{tip}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </CardContent>
//                   <Separator />
//                 </>
//               )}
//               <CardFooter className="pt-4">
//                 <Button
//                   variant="ghost"
//                   onClick={() => toggleCardExpansion(inspiration.destination)}
//                   className="w-full flex items-center justify-center gap-2"
//                 >
//                   {expandedCards[inspiration.destination] ? (
//                     <>
//                       <ChevronUp className="h-4 w-4" /> Collapse
//                     </>
//                   ) : (
//                     <>
//                       <ChevronDown className="h-4 w-4" /> Expand
//                     </>
//                   )}
//                 </Button>
//               </CardFooter>
//             </Card>
//           ))}
//         </div>
//       ) : null}
//     </div>
//   );
// };

// export default TripInspirationGenerator;
import { useState } from 'react';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/use-auth'; // Adjust path as needed
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

// Interface for trip inspiration data
interface TripInspiration {
  destination: string;
  description: string;
  activities: string[];
  budget: {
    currency: string;
    range: {
      min: number;
      max: number;
    };
    perDay: number;
  };
  bestTimeToVisit: string[];
  transportationOptions: string[];
  accommodationSuggestions: string[];
  localCuisine: string[];
  culturalTips: string[];
  imageUrl: string;
}

// Interface for user preferences
interface UserPreferences {
  userId: number;
  budget: string; // e.g., "1000-5000 USD"
  travelStyle: string[]; // e.g., ["beach", "adventure"]
  interests: string[]; // e.g., ["snorkeling", "hiking"]
  preferredClass: string; // e.g., "economy"
  climatePreference: string; // e.g., "cold"
  tripDurationPreference: string; // e.g., "1-week"
}

// Type for travel categories
type CategoryType = 'beach' | 'mountain' | 'city' | 'culture' | 'adventure' | 'food' | 'wellness' | 'nature' | 'history' | 'luxury';

const TripInspirationGenerator = () => {
  // State for loading, inspirations, selected category, and card expansion
  const [isLoading, setIsLoading] = useState(false);
  const [inspirations, setInspirations] = useState<TripInspiration[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);
  const [expandedCards, setExpandedCards] = useState<{ [key: string]: boolean }>({});
  const { toast } = useToast();
  const { user } = useAuth(); // Get current user

  // Fetch user preferences using react-query
  const { data: preferences, isLoading: isPreferencesLoading, isError: isPreferencesError } = useQuery({
    queryKey: ['/api/preferences', user?.id],
    queryFn: async () => {
      if (!user?.id) {
        throw new Error('User ID is required');
      }
      const response = await axios.get<UserPreferences>(`/api/preferences?userId=${user.id}`);
      console.log('GET /api/preferences response:', response.data);
      return response.data;
    },
    enabled: !!user?.id, // Only fetch if user ID exists
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to fetch user preferences. Using default inspiration settings.',
        variant: 'destructive',
      });
    },
  });

  // Define travel categories with labels and emojis
  const categories: { value: CategoryType; label: string; emoji: string }[] = [
    { value: 'beach', label: 'Beach', emoji: '🏖️' },
    { value: 'mountain', label: 'Mountain', emoji: '⛰️' },
    { value: 'city', label: 'City', emoji: '🏙️' },
    { value: 'culture', label: 'Culture', emoji: '🏛️' },
    { value: 'adventure', label: 'Adventure', emoji: '🧗' },
    { value: 'food', label: 'Food', emoji: '🍲' },
    { value: 'wellness', label: 'Wellness', emoji: '🧘' },
    { value: 'nature', label: 'Nature', emoji: '🌳' },
    { value: 'history', label: 'History', emoji: '🏺' },
    { value: 'luxury', label: 'Luxury', emoji: '✨' },
  ];

  // Generate random trip inspirations
  const generateRandomTrip = async (category?: CategoryType) => {
    setIsLoading(true);
    setInspirations([]);
    setExpandedCards({});

    try {
      // Prepare query parameters
      const params: any = {};

      // If a category is provided, use it
      if (category) {
        params.category = category;
      } else {
        // Check if preferences are valid and usable
        if (
          preferences &&
          !isPreferencesError &&
          preferences.travelStyle?.length > 0 &&
          preferences.interests?.length > 0
        ) {
          params.budget = preferences.budget;
          params.travelStyle = preferences.travelStyle.join(',');
          params.interests = preferences.interests.join(',');
          params.preferredClass = preferences.preferredClass;
          params.climatePreference = preferences.climatePreference;
          params.tripDurationPreference = preferences.tripDurationPreference;
          toast({
            title: 'Personalized Suggestions',
            description: 'Trip inspirations tailored to your preferences!',
            variant: 'default',
          });
        } else {
          // No valid preferences or category, select a random category
          const randomCategory = categories[Math.floor(Math.random() * categories.length)].value;
          params.category = randomCategory;
          toast({
            title: 'Random Category Selected',
            description: `No preferences found. Generating inspirations for ${randomCategory} destinations.`,
            variant: 'default',
          });
        }
      }

      // Call trip inspiration API
      const response = await axios.get<TripInspiration[]>('/api/trip-inspiration/random', { params });
      setInspirations(response.data);

      // Log generated inspirations
      response.data.forEach((inspiration) => {
        console.log('Trip inspiration generated:', inspiration.destination);
      });
    } catch (error: any) {
      console.error('Error generating trip inspirations:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        params,
      });
      toast({
        title: 'Error',
        description: 'Failed to generate trip inspirations. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle card expansion state
  const toggleCardExpansion = (destination: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [destination]: !prev[destination],
    }));
  };

  // Combine loading states for preferences and inspirations
  const isAnyLoading = isLoading || isPreferencesLoading;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="text-center flex-1">
          <h2 className="text-3xl font-bold mb-2 flex items-center justify-center">
            <Sparkles className="h-6 w-6 mr-2 text-yellow-500" />
            One-Click Trip Inspiration
            <Sparkles className="h-6 w-6 ml-2 text-yellow-500" />
          </h2>
          <p className="text-muted-foreground">
            Discover your next adventure with a single click or refine by category
          </p>
        </div>
        {inspirations.length > 0 && (
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setInspirations([]);
                setExpandedCards({});
              }}
            >
              Clear
            </Button>
            <Button onClick={() => generateRandomTrip(selectedCategory)} disabled={isAnyLoading}>
              Generate More
            </Button>
          </div>
        )}
      </div>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((category) => (
          <Button
            key={category.value}
            variant={selectedCategory === category.value ? 'default' : 'outline'}
            className="flex items-center gap-1"
            onClick={() => {
              setSelectedCategory(category.value);
              generateRandomTrip(category.value);
            }}
            disabled={isAnyLoading}
          >
            <span>{category.emoji}</span>
            <span>{category.label}</span>
          </Button>
        ))}
      </div>

      {/* Surprise Me Button */}
      <div className="flex justify-center mb-8">
        <Button
          size="lg"
          onClick={() => {
            setSelectedCategory(null);
            generateRandomTrip();
          }}
          disabled={isAnyLoading}
          className="relative overflow-hidden group"
        >
          <span className="relative z-10">
            {isAnyLoading ? 'Generating Inspirations...' : 'Surprise Me!'}
          </span>
          <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
        </Button>
      </div>

      {/* Loading State */}
      {isAnyLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, index) => (
            <Card key={index} className="w-full">
              <CardHeader>
                <Skeleton className="h-8 w-[250px] mb-2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-[200px] w-full mb-4" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Skeleton className="h-6 w-[100px] mb-2" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                  <div>
                    <Skeleton className="h-6 w-[100px] mb-2" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : inspirations.length > 0 ? (
        /* Inspirations Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {inspirations.map((inspiration) => (
            <Card key={inspiration.destination} className="w-full flex flex-col">
              {/* Image Header */}
              <div className="relative h-[250px] overflow-hidden rounded-t-lg">
                <img
                  src={inspiration.imageUrl}
                  alt={inspiration.destination}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <h3 className="text-2xl font-bold text-white">{inspiration.destination}</h3>
                </div>
              </div>
              <CardHeader className="flex-1">
                <CardDescription className="text-lg">{inspiration.description}</CardDescription>
              </CardHeader>
              {expandedCards[inspiration.destination] && (
                <>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-lg mb-2">Activities</h4>
                      <ul className="space-y-2">
                        {inspiration.activities.map((activity, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="text-base leading-tight">•</span>
                            <span className="text-base">{activity}</span>
                          </li>
                        ))}
                      </ul>

                      <h4 className="font-semibold text-lg mt-4 mb-2">Budget</h4>
                      <div className="space-y-1">
                        <p>
                          <span className="font-medium">Range:</span>{' '}
                          {inspiration.budget.currency} {inspiration.budget.range.min.toLocaleString()} -{' '}
                          {inspiration.budget.range.max.toLocaleString()}
                        </p>
                        <p>
                          <span className="font-medium">Per Day:</span> ~{inspiration.budget.currency}{' '}
                          {inspiration.budget.perDay.toLocaleString()}
                        </p>
                      </div>

                      <h4 className="font-semibold text-lg mt-4 mb-2">Best Time to Visit</h4>
                      <div className="flex flex-wrap gap-2">
                        {inspiration.bestTimeToVisit.map((time, idx) => (
                          <Badge key={idx} variant="outline">
                            {time}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-lg mb-2">Accommodations</h4>
                      <ul className="space-y-2">
                        {inspiration.accommodationSuggestions.map((accommodation, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="text-base leading-tight">•</span>
                            <span className="text-base">{accommodation}</span>
                          </li>
                        ))}
                      </ul>

                      <h4 className="font-semibold text-lg mt-4 mb-2">Local Cuisine</h4>
                      <ul className="space-y-2">
                        {inspiration.localCuisine.map((cuisine, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="text-base leading-tight">•</span>
                            <span className="text-base">{cuisine}</span>
                          </li>
                        ))}
                      </ul>

                      <h4 className="font-semibold text-lg mt-4 mb-2">Cultural Tips</h4>
                      <ul className="space-y-2">
                        {inspiration.culturalTips.map((tip, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="text-base leading-tight">•</span>
                            <span className="text-base">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <Separator />
                </>
              )}
              <CardFooter className="pt-4">
                <Button
                  variant="ghost"
                  onClick={() => toggleCardExpansion(inspiration.destination)}
                  className="w-full flex items-center justify-center gap-2"
                >
                  {expandedCards[inspiration.destination] ? (
                    <>
                      <ChevronUp className="h-4 w-4" /> Collapse
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4" /> Expand
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default TripInspirationGenerator;