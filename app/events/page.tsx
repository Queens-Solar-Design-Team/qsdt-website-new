"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventCalendar from "@/components/EventCalendar";

export default function Events() {
  return (
    <div>
        <Navbar/>
        <EventCalendar/>
        <Footer/>
    </div>
  )
}