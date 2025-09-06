import React, { useEffect, useState, useMemo } from "react";
import { useAuth } from "@/hooks/use-auth";
import DashboardNav from "@/components/layout/dashboard-nav";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import {
  CreditCard,
  Plane,
  Building2,
  Car,
  UtensilsCrossed,
  Contact,
  Search,
} from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BudgetBreakdown, ExpensesReport } from "@/components/ui/budget-visualization";
import { useLocation } from "wouter";
import SlideshowBackground from "@/components/ui/slideshowbackground";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

// Define the Contact interface to match the API and schema
interface Contact {
  googleId: string;
  name: string;
  email: string | null;
  phone: string | null;
}

// Define the PaymentMethod interface (removed cvv from display/storage)
interface PaymentMethod {
  id: string;
  cardNumber: string;
  expiryDate: string;
  cardholderName: string;
}

export default function ProfilePage() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<"preferences" | "payments" | "history" | "contacts">("preferences");
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]); // New local state for immediate reflection

  // Fetch preferences
  const { data: preferences, isLoading: isPreferencesLoading, isError, error } = useQuery({
    queryKey: ["/api/preferences", user?.id],
    queryFn: async () => {
      if (!user?.id) {
        throw new Error("User ID is required");
      }
      const response = await axios.get(`/api/preferences`, {
        params: { userId: user.id },
      });
      console.log("GET /api/preferences response:", response.data);
      return response.data;
    },
    enabled: !!user?.id,
  });

  // Fetch payment methods
  const { data: paymentMethodsData, isLoading: isPaymentMethodsLoading } = useQuery({
    queryKey: ["/api/payment-methods", user?.id],
    queryFn: async () => {
      if (!user?.id) {
        throw new Error("User ID is required");
      }
      const response = await axios.get(`/api/payment-methods`, {
        params: { userId: user.id },
      });
      console.log("GET /api/payment-methods response:", response.data);
      return response.data; // Expected: { paymentMethods: PaymentMethod[] }
    },
    enabled: !!user?.id && activeTab === "payments",
    onSuccess: (data) => {
      setPaymentMethods(data?.paymentMethods || []); // Update local state on fetch success
    },
  });

  // Fetch contacts from database
  const { data: contactsData, isLoading: isContactsLoading, refetch: refetchContacts } = useQuery({
    queryKey: ["/api/contacts", user?.id],
    queryFn: async () => {
      if (!user?.id) {
        throw new Error("User ID is required");
      }
      const response = await axios.get(`/api/contacts`, {
        params: { userId: user.id },
      });
      console.log("GET /api/contacts response:", response.data);
      return response.data; // Expected: { contacts: Contact[], count: number }
    },
    enabled: !!user?.id && activeTab === "contacts",
    onSuccess: (data) => {
      console.log("Contacts query onSuccess - Raw data:", data);
      const fetchedContacts = Array.isArray(data?.contacts) ? [...data.contacts] : [];
      console.log("Setting contacts state:", fetchedContacts);
      setContacts(fetchedContacts);
      console.log("Contacts state after set:", fetchedContacts);
    },
    onError: (err: any) => {
      console.error("Contacts query error:", err);
      toast({
        title: "Error",
        description: err.message || "Failed to fetch contacts",
        variant: "destructive",
      });
    },
  });

  // Refetch contacts when contacts tab is selected
  useEffect(() => {
    if (activeTab === "contacts" && user?.id) {
      console.log("Refetching contacts for user:", user.id);
      refetchContacts();
    }
  }, [activeTab, user?.id, refetchContacts]);

  // Determine travelType for slideshow
  const travelType = isPreferencesLoading || !preferences?.travelStyle?.[0]
    ? 'adventure'
    : preferences.travelStyle[0].toLowerCase();

  // Initialize preference form
  const preferenceForm = useForm({
    defaultValues: {
      name: preferences?.name || "",
      age: preferences?.age ? String(preferences.age) : "",
      gender: preferences?.gender || "",
      health: preferences?.health || "",
      monthlyBudget: preferences?.monthlyBudget ? String(preferences.monthlyBudget) : "",
      annualBudget: preferences?.annualBudget ? String(preferences.annualBudget) : "",
      religion: preferences?.religion || "",
      education: preferences?.education || "",
      travelStyle: preferences?.travelStyle || [],
      interests: preferences?.interests || [],
      climatePreference: preferences?.climatePreference || "",
      tripDurationPreference: preferences?.tripDurationPreference || "",
    },
  });

  // Initialize payment method form (cvv is sent to API but not stored in state/display)
  const paymentForm = useForm<{
    cardNumber: string;
    expiryDate: string;
    cardholderName: string;
    cvv: string;
  }>({
    defaultValues: {
      cardNumber: "",
      expiryDate: "",
      cardholderName: "",
      cvv: "",
    },
  });

  // Sync contacts mutation
  const syncContactsMutation = useMutation({
    mutationFn: async () => {
      if (!user?.id) {
        throw new Error("User ID is required");
      }
      const response = await axios.post("/api/sync-contacts", { userId: user.id });
      console.log("POST /api/sync-contacts response:", response.data);
      return response.data; // Expected: { contacts: Contact[], count: number }
    },
    onSuccess: (data) => {
      console.log("Sync contacts success - Setting contacts:", data.contacts);
      setContacts(Array.isArray(data?.contacts) ? [...data.contacts] : []);
      queryClient.invalidateQueries({ queryKey: ["/api/contacts", user?.id] });
      toast({
        title: "Contacts Synced",
        description: `Successfully synced ${data.count || 0} contacts.`,
      });
    },
    onError: (error: any) => {
      console.error("Sync contacts error:", error);
      toast({
        title: "Sync Failed",
        description: error.response?.data?.message || error.message || "Failed to sync contacts",
        variant: "destructive",
      });
    },
  });

  // Delete contact mutation
  const deleteContactMutation = useMutation({
    mutationFn: async (googleId: string) => {
      if (!user?.id) {
        throw new Error("User ID is required");
      }
      await axios.delete(`/api/contacts/${googleId}`, {
        params: { userId: user.id },
      });
      return googleId;
    },
    onSuccess: (googleId) => {
      console.log("Deleting contact with googleId:", googleId);
      setContacts(contacts.filter((contact) => contact.googleId !== googleId));
      queryClient.invalidateQueries({ queryKey: ["/api/contacts", user?.id] });
      toast({
        title: "Contact Removed",
        description: "The contact has been successfully removed.",
      });
    },
    onError: (error: any) => {
      console.error("Delete contact error:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || error.message || "Failed to remove contact",
        variant: "destructive",
      });
    },
  });

  // Update preferences mutation
  const updatePreferencesMutation = useMutation({
    mutationFn: async (formData: any) => {
      if (!user?.id) {
        throw new Error("User ID is required");
      }
      const payload = { ...formData, userId: user.id };
      const response = await axios.post("/api/preferences", payload);
      console.log("POST /api/preferences response:", response.data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/preferences", user?.id] });
      toast({
        title: "Preferences Updated",
        description: "Your travel preferences have been saved.",
      });
      setLocation("/");
    },
    onError: (error: any) => {
      console.error("Mutation Error:", error);
      toast({
        title: "Update Failed",
        description: error.response?.data?.message || error.message || "Failed to save preferences",
        variant: "destructive",
      });
    },
  });

  // Add payment method mutation
  const addPaymentMethodMutation = useMutation({
    mutationFn: async (data: { cardNumber: string; expiryDate: string; cardholderName: string; cvv: string; }) => {
      if (!user?.id) {
        throw new Error("User ID is required");
      }
      const payload = { ...data, userId: user.id };
      const response = await axios.post("/api/payment-methods", payload);
      console.log("POST /api/payment-methods response:", response.data);
      return response.data; // Assume returns the new PaymentMethod { id, cardNumber, expiryDate, cardholderName }
    },
    onSuccess: (newMethod: PaymentMethod) => {
      // Immediately update local state to reflect the new payment method
      setPaymentMethods((prev) => [...prev, newMethod]);
      queryClient.invalidateQueries({ queryKey: ["/api/payment-methods", user?.id] }); // Refetch for sync
      toast({
        title: "Payment Method Added",
        description: "Your payment method has been successfully added.",
      });
      paymentForm.reset();
      setIsPaymentModalOpen(false);
    },
    onError: (error: any) => {
      console.error("Add payment method error:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || error.message || "Failed to add payment method",
        variant: "destructive",
      });
    },
  });

  // Update preference form when preferences change
  useEffect(() => {
    if (preferences) {
      console.log("Updating form with preferences:", preferences);
      preferenceForm.reset({
        name: preferences.name || "",
        age: preferences.age ? String(preferences.age) : "",
        gender: preferences.gender || "",
        health: preferences.health || "",
        monthlyBudget: preferences.monthlyBudget ? String(preferences.monthlyBudget) : "",
        annualBudget: preferences.annualBudget ? String(preferences.annualBudget) : "",
        religion: preferences.religion || "",
        education: preferences.education || "",
        travelStyle: preferences.travelStyle || [],
        interests: preferences.interests || [],
        climatePreference: preferences.climatePreference || "",
        tripDurationPreference: preferences.tripDurationPreference || "",
      });
    }
  }, [preferences, preferenceForm]);

  // Filter contacts based on search query
  const filteredContacts = useMemo(() => {
    const result = contacts.filter((contact) =>
      [contact.name, contact.email, contact.phone]
        .filter((field): field is string => field != null)
        .some((field) => field.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    console.log("Filtered contacts length:", result.length);
    return result;
  }, [contacts, searchQuery]);

  const budgetData = useMemo(() => {
    const monthlyBudget = Number(preferences?.monthlyBudget) || 5000;
    return {
      total: monthlyBudget,
      data: [
        {
          category: "Flights",
          amount: monthlyBudget * 0.4,
          color: "#FF6B6B",
        },
        {
          category: "Hotels",
          amount: monthlyBudget * 0.3,
          color: "#4ECDC4",
        },
        {
          category: "Dining",
          amount: monthlyBudget * 0.15,
          color: "#45B7D1",
        },
        {
          category: "Transportation",
          amount: monthlyBudget * 0.1,
          color: "#96CEB4",
        },
        {
          category: "Activities",
          amount: monthlyBudget * 0.05,
          color: "#FFEEAD",
        },
      ],
    };
  }, [preferences?.monthlyBudget]);

  const expenseData = useMemo(() => {
    const monthlyBudget = Number(preferences?.monthlyBudget) || 5000;
    const totalSpent = monthlyBudget * 0.6;
    return {
      total: totalSpent,
      data: [
        {
          category: "Flights",
          amount: totalSpent * 0.35,
          color: "#FF6B6B",
        },
        {
          category: "Hotels",
          amount: totalSpent * 0.25,
          color: "#4ECDC4",
        },
        {
          category: "Dining",
          amount: totalSpent * 0.20,
          color: "#45B7D1",
        },
        {
          category: "Transportation",
          amount: totalSpent * 0.15,
          color: "#96CEB4",
        },
        {
          category: "Activities",
          amount: totalSpent * 0.05,
          color: "#FFEEAD",
        },
      ],
    };
  }, [preferences?.monthlyBudget]);

  if (isPreferencesLoading || (activeTab === "contacts" && isContactsLoading) || (activeTab === "payments" && isPaymentMethodsLoading)) {
    return (
      <div className="flex h-screen items-center justify-center relative">
        <SlideshowBackground travelType={travelType} />
        <Loader2 className="h-8 w-8 animate-spin z-10" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-screen items-center justify-center relative">
        <SlideshowBackground travelType={travelType} />
        <p className="text-red-500 z-10">
          Failed to load preferences: {error?.message || "Unknown error"}
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-screen relative">
      <SlideshowBackground travelType={travelType} />
      <aside className="w-64 border-r z-10 bg-white/80 backdrop-blur-sm">
        <DashboardNav />
      </aside>
      <main className="flex-1 overflow-y-auto p-8 z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold mb-6">Profile Settings</h1>

          {user?.username && (
            <div className="text-muted-foreground mb-6">
              Logged in as {user.username}
            </div>
          )}

          <div className="flex space-x-4 mb-6">
            <Button
              variant={activeTab === "preferences" ? "default" : "outline"}
              onClick={() => setActiveTab("preferences")}
            >
              Preferences
            </Button>
            <Button
              variant={activeTab === "payments" ? "default" : "outline"}
              onClick={() => setActiveTab("payments")}
            >
              Payment Methods
            </Button>
            <Button
              variant={activeTab === "history" ? "default" : "outline"}
              onClick={() => setActiveTab("history")}
            >
              Booking History
            </Button>
            <Button
              variant={activeTab === "contacts" ? "default" : "outline"}
              onClick={() => setActiveTab("contacts")}
            >
              Contacts
            </Button>
          </div>

          {activeTab === "preferences" && (
            <>
              <Card className="mb-6 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>User Profile</CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...preferenceForm}>
                    <form
                      onSubmit={preferenceForm.handleSubmit((data) =>
                        updatePreferencesMutation.mutate(data)
                      )}
                      className="space-y-6"
                    >
                      <FormField
                        control={preferenceForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter your name"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={preferenceForm.control}
                        name="age"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Age</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Enter your age"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={preferenceForm.control}
                        name="gender"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Gender</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select gender" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                                <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={preferenceForm.control}
                        name="health"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Health Information</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Enter any health information"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={preferenceForm.control}
                        name="monthlyBudget"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Monthly Travel Budget</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Enter amount"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={preferenceForm.control}
                        name="annualBudget"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Annual Travel Budget</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Enter amount"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={preferenceForm.control}
                        name="religion"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Religion</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter your religion"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={preferenceForm.control}
                        name="education"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Education Qualification</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select education level" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="high-school">High School</SelectItem>
                                <SelectItem value="associate">Associate Degree</SelectItem>
                                <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
                                <SelectItem value="masters">Master's Degree</SelectItem>
                                <SelectItem value="doctorate">Doctorate</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={preferenceForm.control}
                        name="travelStyle"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Travel Style</FormLabel>
                            <Select
                              onValueChange={(value) => {
                                if (!field.value.includes(value)) {
                                  field.onChange([...field.value, value]);
                                }
                              }}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select travel styles" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="luxury">Luxury</SelectItem>
                                <SelectItem value="adventure">Adventure</SelectItem>
                                <SelectItem value="cultural">Cultural</SelectItem>
                                <SelectItem value="budget">Budget</SelectItem>
                                <SelectItem value="family">Family</SelectItem>
                              </SelectContent>
                            </Select>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {field.value.map((style) => (
                                <Badge
                                  key={style}
                                  variant="secondary"
                                  className="cursor-pointer"
                                  onClick={() => {
                                    field.onChange(field.value.filter((s) => s !== style));
                                  }}
                                >
                                  {style} ✕
                                </Badge>
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={preferenceForm.control}
                        name="interests"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Interests</FormLabel>
                            <Select
                              onValueChange={(value) => {
                                if (!field.value.includes(value)) {
                                  field.onChange([...field.value, value]);
                                }
                              }}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select your interests" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="history">History & Culture</SelectItem>
                                <SelectItem value="food">Food & Cuisine</SelectItem>
                                <SelectItem value="nature">Nature & Outdoors</SelectItem>
                                <SelectItem value="shopping">Shopping</SelectItem>
                                <SelectItem value="relaxation">Relaxation</SelectItem>
                              </SelectContent>
                            </Select>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {field.value.map((interest) => (
                                <Badge
                                  key={interest}
                                  variant="secondary"
                                  className="cursor-pointer"
                                  onClick={() => {
                                    field.onChange(field.value.filter((i) => i !== interest));
                                  }}
                                >
                                  {interest} ✕
                                </Badge>
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={preferenceForm.control}
                        name="climatePreference"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preferred Climate</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select climate preference" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="warm">Warm</SelectItem>
                                <SelectItem value="cold">Cold</SelectItem>
                                <SelectItem value="moderate">Moderate</SelectItem>
                                <SelectItem value="tropical">Tropical</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={preferenceForm.control}
                        name="tripDurationPreference"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preferred Trip Duration</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select preferred duration" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="weekend">Weekend Getaway</SelectItem>
                                <SelectItem value="1-week">1 Week</SelectItem>
                                <SelectItem value="2-Weeks">2 Weeks</SelectItem>
                                <SelectItem value="longTerm">Long Term</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="flex justify-end gap-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setLocation("/")}
                          disabled={updatePreferencesMutation.isPending}
                        >
                          Skip
                        </Button>
                        <Button
                          type="submit"
                          disabled={updatePreferencesMutation.isPending || !user?.id}
                        >
                          {updatePreferencesMutation.isPending ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Saving...
                            </>
                          ) : (
                            "Save Preferences"
                          )}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </CardContent>
              </Card>
              <BudgetBreakdown data={budgetData.data} total={budgetData.total} />
              <ExpensesReport data={expenseData.data} total={expenseData.total} />
            </>
          )}

          {activeTab === "payments" && (
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentMethods.length > 0 ? (
                    paymentMethods.map((method) => (
                      <Card key={method.id}>
                        <CardContent className="p-4 flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <CreditCard className="h-6 w-6" />
                            <div>
                              <div className="font-medium">•••• •••• •••• {method.cardNumber?.slice(-4) || 'XXXX'}</div>
                              <div className="text-sm text-muted-foreground">
                                Expires {method.expiryDate || 'N/A'}
                              </div>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            Remove
                          </Button>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-sm text-muted-foreground">
                      No payment methods added yet
                    </div>
                  )}
                  <Button
                    className="w-full"
                    onClick={() => setIsPaymentModalOpen(true)}
                  >
                    Add New Payment Method
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <Dialog open={isPaymentModalOpen} onOpenChange={setIsPaymentModalOpen}>
            <DialogContent className="bg-white/80 backdrop-blur-sm">
              <DialogHeader>
                <DialogTitle>Add New Payment Method</DialogTitle>
              </DialogHeader>
              <Form {...paymentForm}>
                <form
                  onSubmit={paymentForm.handleSubmit((data) => addPaymentMethodMutation.mutate(data))}
                  className="space-y-6"
                >
                  <FormField
                    control={paymentForm.control}
                    name="cardholderName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Cardholder Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter cardholder name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={paymentForm.control}
                    name="cardNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Card Number</FormLabel>
                        <FormControl>
                          <Input placeholder="1234 5678 9012 3456" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={paymentForm.control}
                    name="expiryDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Expiry Date</FormLabel>
                        <FormControl>
                          <Input placeholder="MM/YY" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={paymentForm.control}
                    name="cvv"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>CVV</FormLabel>
                        <FormControl>
                          <Input placeholder="123" type="password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsPaymentModalOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={addPaymentMethodMutation.isPending || !user?.id}
                    >
                      {addPaymentMethodMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Adding...
                        </>
                      ) : (
                        "Add Payment Method"
                      )}
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>

          {activeTab === "history" && (
            <div className="space-y-4">
              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Plane className="w-5 h-5 mr-2" />
                    Flight Bookings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground">
                    No flight bookings yet
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building2 className="w-5 h-5 mr-2" />
                    Hotel Bookings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground">
                    No hotel bookings yet
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Car className="w-5 h-5 mr-2" />
                    Ride History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground">
                    No ride history yet
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <UtensilsCrossed className="w-5 h-5 mr-2" />
                    Dining Reservations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground">
                    No dining reservations yet
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "contacts" && (
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Contact className="w-5 h-5 mr-2" />
                  Contacts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <Button
                    onClick={() => syncContactsMutation.mutate()}
                    disabled={syncContactsMutation.isPending}
                  >
                    {syncContactsMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Syncing Contacts...
                      </>
                    ) : (
                      "Sync My Contacts"
                    )}
                  </Button>

                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search contacts by name, email, or phone"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <div className="space-y-4">
                    {contacts.length === 0 && !isContactsLoading ? (
                      <div className="text-sm text-muted-foreground">
                        No contacts synced yet. Click 'Sync My Contacts' to add contacts.
                      </div>
                    ) : filteredContacts.length === 0 && searchQuery ? (
                      <div className="text-sm text-muted-foreground">
                        No contacts match your search
                      </div>
                    ) : (
                      <>
                        <div className="text-sm text-muted-foreground">
                          Showing {filteredContacts.length} of {contacts.length} contacts
                        </div>
                        {filteredContacts.map((contact) => (
                          <Card key={contact.googleId}>
                            <CardContent className="p-4 flex items-center justify-between">
                              <div>
                                <div className="font-medium">{contact.name || 'No name'}</div>
                                <div className="text-sm text-muted-foreground">
                                  {contact.email || 'No email'}
                                  {contact.phone && ` | ${contact.phone}`}
                                </div>
                              </div>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => deleteContactMutation.mutate(contact.googleId)}
                                disabled={deleteContactMutation.isPending}
                              >
                                Remove
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}