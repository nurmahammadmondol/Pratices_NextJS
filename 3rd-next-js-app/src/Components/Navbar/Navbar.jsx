"use client"

import { signOut, useSession } from "@/lib/auth-client";
import Link from "next/link";
import React from "react";

const Navbar = () => {

  const {data, isPending}=useSession();

  if(isPending){
    return <div>
      <h3>Loading...........</h3>
    </div>
  }
  console.log(data?.user?.name)


  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">daisyUI</a>
        </div>
        <div className="flex-none">
          <ul className="flex items-center gap-4">
            <li>
              About
            </li>
            <li>Contact</li>
           
             <li className="">{data ? <div className="border p-2 rounded-2xl">{data?.user?.name}</div> : <Link href="/auth/signin" className="btn">Log IN</Link>}</li>
             {
              data && <li onClick={()=>signOut()} className="btn">Log Out</li>
             }
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
