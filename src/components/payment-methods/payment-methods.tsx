import Image from "next/image";
import paymentMethods from "../../../public/images/payment-methods.png";

export default function PaymentMethods() {
  return (
    <section className="mx-auto max-w-352 bg-black font-geist text-white sm:px-6 pb-20">
      <Image
        src={paymentMethods}
        alt="Payment Methods"
        className="w-full h-auto object-contain"
      />
    </section>
  );
}
