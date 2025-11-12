"use client";

import React, { use, useState } from "react";
import localData from "@/localData";
import { ButtonDemo } from "@/components/index";
import { ArrowRight } from "lucide-react";
import * as serviceActions from "@/lib/actions/services";
import { useStripeContext } from "@/context/StripeContext";
import { Service } from "@/types/service";
import { redirect } from "next/navigation";
import useAlert from "@/hooks/useAlert";
import { useFirebaseAuthContext } from "@/context/FirebaseAuthContext";
import { Loader2 } from "lucide-react";
import { formatWithCommas } from "@/lib/utils/utils";

const { markIcon } = localData.svgs;

const ServiceCard = ({ service = {}, className = "" }: any) => {
  const [isLoading, setIsLoading] = useState(false);
  const { services } = useStripeContext();
  const { currentUser } = useFirebaseAuthContext();

  const { warningAlert, errorAlert } = useAlert();

  const handleCheckout = async () => {
    if (!currentUser) return warningAlert("Sign in to your account to subscribe.");

    setIsLoading(true);
    const res = await serviceActions.checkout({
      service,
      user: {
        email: currentUser.email,
        id: currentUser.uid,
      },
    });
    setIsLoading(false);
    if (res.success) {
      // alert('sucess')
      redirect(res.url!);
    } else {
      // alert(res.message || "error");
      errorAlert(res.message || "error");
    }
  };

  return (
    <div className={`${className} card services-card shadow rounded-xl p-6 border flex flex-col`}>
      <div className="card-header min-h-[70px]">
        <h4 className="font-normal! text-lg">{service.name}</h4>
      </div>
      <div className="card-body flex-1 mb-3">
        <div className="text-[2.1rem] leading-[1.1]">
          {service.price ? "$" + formatWithCommas((service.price / 100).toFixed(0)) : "Custom"}
        </div>
        <div className="text-xs mb-7">Per month/user</div>
        <p className="card-description text-sm font-medium mb-2">{service.description}</p>
        <ul className="mb-4">
          {service.marketing_features &&
            service.marketing_features.map((feature: any, index: any) => {
              return (
                <li key={index} className="text-sm text-gray-500 flex items-center gap-2 mb-2">
                  <div>{markIcon}</div>
                  {feature.name}
                </li>
              );
            })}
        </ul>
      </div>
      <div className="card-body">
        <ButtonDemo
          className="w-full group "
          onClick={() => handleCheckout()}
          disabled={isLoading}
          text={
            <span className="flex items-center justify-center gap-2">
              Get Started
              <ArrowRight className="transition-opacity duration-300 opacity-0 group-hover:opacity-100" />
              {isLoading && <Loader2 />}
            </span>
          }
        ></ButtonDemo>
      </div>
    </div>
  );
};

export default ServiceCard;
