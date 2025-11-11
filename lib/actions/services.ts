"use server";
import { stripe } from "@/lib/stripe/Stripe";
import Stripe from "stripe";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export const getServices = async () => {
  try {
    const services = await stripe.products.list({
      expand: ["data.default_price"],
    });
    const plainServices = JSON.parse(JSON.stringify(services));

    return { success: true, services: plainServices };
  } catch (error: any) {
    // console.error("Stripe checkout error:", error);
    return { success: false, message: error.message };
  }
};

export const checkout = async ({ service = {}, user = "" }: any) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: service.priceId,
        //   price_data: {
        //     currency: "cad",
        //     product_data: { name: service.name },
        //     unit_amount: service.price, // Stripe expects amount in cents
        //   },
          quantity: service.quantity,
        },
      ],
      //   mode: "payment",
      success_url: `${baseUrl}/success`,
      cancel_url: `${baseUrl}/`,
      customer_email: user.email,
      metadata: {
        userId: user.userId,
      },
      mode: "subscription",
    });

    return { success: true, url: session.url };
  } catch (error: any) {
    // console.error("Stripe checkout error:", error);
    return { success: false, message: error.message };
  }
};
