import { UserButton } from "@clerk/nextjs";
import Image from "next/image";

export default function Home() {
  return (
    <>
   <div className="w-[500px]">
     <UserButton></UserButton>
   </div>
    <div className="py-10 text-center  text-8xl text-rose-gold">
      Welcome Pentella
    </div>
    </>
  );
}
