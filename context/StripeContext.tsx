"use client";

import React, { useState, createContext, useContext, useEffect } from "react";
import * as serviceActions from "@/lib/actions/services";
import useAlert from "@/hooks/useAlert";
import Stripe from "stripe";

export type FetchedServiceProps = Stripe.Product;

import { Service } from "@/types/service";

type StripeContextType = {
  services: Service[];
  serServices: (_: any) => void;
  isCartSheetOpen: boolean;
  setIsCartSheetOpen: (_: any) => void;
  isServicesLoading: boolean
};

export const StripeContext = createContext<StripeContextType | null>(null);

export default function StripeProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [fetchedProducts, setFetchedServices] = useState<FetchedServiceProps[]>([]);
  const [services, serServices] = useState<Service[]>([]);
  const [isServicesLoading,setIsServicesLoading] = useState(false)

  const { errorAlert } = useAlert();

  const fetchServices = async () => {
    setIsServicesLoading(true)
    const res = await serviceActions.getServices();
    setIsServicesLoading(false)
    console.log(res);
    if (res.success) {
      setFetchedServices(res.services.data);
      const filteredServices = res.services.data.map((service: FetchedServiceProps) => {
        const price = service.default_price as Stripe.Price;

        return {
          id: service.id,
          name: service.name,
          description: service.description,
          images: service.images,
          // price: (price.unit_amount! / 100).toFixed(2),
          price: price.unit_amount,
          priceId: price.id,
          quantity: 1,
          marketing_features: service.marketing_features
        };
      });
      serServices(filteredServices);
    } else {
      errorAlert(res.message || "Error");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const [isCartSheetOpen, setIsCartSheetOpen] = useState(false);

  return (
    <StripeContext.Provider
      value={{
        services,
        serServices,
        isCartSheetOpen,
        setIsCartSheetOpen,
        isServicesLoading
      }}
    >
      {children}
    </StripeContext.Provider>
  );
}

export const useStripeContext = () => {
  const context = useContext(StripeContext);
  if (!context) {
    throw new Error("useStripeContext must be used within an Provider");
  }
  return context;
};
