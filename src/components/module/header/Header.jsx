"use client";
import Image from "next/image";
import React, { useState } from "react";
import Input from "../input/Input";
import { CiSearch } from "react-icons/ci";
import { MdOutlineLocalGroceryStore } from "react-icons/md";
import Button from "../button/Button";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
    const [value, setValue] = useState("");
    const pathname = usePathname();

    return (
        <div>
            {/* NavBar */}
            <div className="pt-8 flex items-center justify-between">
                {/* Logo */}
                <Image src="/img/NexusHub.jpg" width={190} height={50} alt="NexusHub" />
                {/* Input Search */}
                <Input
                    icon={<CiSearch size={24} className="text-gray-400" />}
                    type="search"
                    placeholder="Search"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    customeStyle="w-[793px]"
                />
                {/* Basket & Profile / Register or Login */}
                {/* if user has cookie show Basket & Profile */}
                <div className="flex items-center gap-x-7 *:cursor-pointer">
                    <MdOutlineLocalGroceryStore size={26} className="text-neutral-900" />
                    <Image width={40} height={40} src='/img/account.jpg' alt="profile" >
                        {/* <Link /> */}
                    </Image>
                </div>
                {/* <Button title={"Sign In"} /> */}
            </div>
            {/* Links */}
            <div className="py-10 flex items-center justify-start gap-x-12">
                <Link href="/" className={pathname === "/" ? "text-primary-500" : "text-neutral-500"}>Home</Link>
                <Link href="/product" className={pathname === "/product" ? "text-primary-500" : "text-neutral-500"}>Product</Link>
                <Link href="/contact" className={pathname === "/contact" ? "text-primary-500" : "text-neutral-500"}>Contact</Link>
            </div>
            {/* Line */}
            <div className="w-full h-[1px] bg-gray-200"></div>
        </div>
    );
}
