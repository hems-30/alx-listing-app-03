import React from "react";
import Banner from "@/components/Banner";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { IMAGES } from "@/constants/images";
import Pill from "@/components/Pill";
import PropertyCard from "@/components/PropertyCard";
import { PROPERTYLISTINGSAMPLE } from "@/constants/index";


const listings = [
  { id: 1, title: "Cozy Apartment", description: "A nice cozy place to stay." },
  { id: 2, title: "Modern Studio", description: "Close to the city center." },
  { id: 3, title: "Beach House", description: "Enjoy the ocean view." },
  { id: 4, title: "Mountain Cabin", description: "Peaceful and secluded." },
  { id: 5, title: "Urban Loft", description: "Stylish city living." },
  { id: 6, title: "Country Villa", description: "Spacious and serene." },
];

const filters = ["Top Villa", "Self Checkin", "Free Reschedule", "Pool", "Luxury", "Pet Friendly"];

export default function Home() {
  return (
    <main>
      {/* Hero section*/}
      <section
        className="relative flex flex-col justify-center items-center text-center text-white h-[400px] md:h-[500px] bg-cover bg-center"
        style={{ backgroundImage: `url(${IMAGES.HERO})` }}
      >
        <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">
          Find your favorite place here!
        </h1>
        <p className="mt-4 text-lg md:text-2xl drop-shadow-md max-w-xl px-4">
          The best prices for over 2 million properties worldwide.
        </p>
      </section>

         {/* Filter Section */}
      <section className="flex gap-3 overflow-x-auto mb-6">
        {filters.map((label) => (
          <Pill key={label} label={label} />
        ))}
      </section>

        <Banner />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-8">
          {listings.map((item) => (
            <Card key={item.id} title={item.title} description={item.description} />
            ))}
        </div>
        <div className="flex justify-center">
          <Button>View More Listings</Button>
        </div>

      <section className="my-8">
        <h2 className="text-2xl font-bold mb-4">Available Properties</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROPERTYLISTINGSAMPLE.map((property) => (
            <PropertyCard
            key={property.id}
            name={property.name}
            image={property.image}
            price={property.price}
            rating={property.rating}
            />
          ))}
        </div>
      </section>
    </main>
  );
}