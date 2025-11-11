import React, { FC, Suspense } from "react";

import ListingCard from "@/components/ListingCard";
import LoadMore from "@/components/LoadMore";
import EmptyState from "@/components/EmptyState";

import { getListings } from "@/services/listing";
import { getFavorites } from "@/services/favorite";

export const dynamic = "force-dynamic";

interface HomeProps {
  searchParams?: { [key: string]: string | undefined };
}

const Home: FC<HomeProps> = async ({ searchParams }) => {
  const { listings, nextCursor } = await getListings(searchParams);
  const favorites = await getFavorites();

  if (!listings || listings.length === 0) {
    return (
      <EmptyState
        title="No Properties Found"
        subtitle="Try adjusting your search filters or check back later for new listings."
      />
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="main-container pt-8 pb-8">
        <div className="bg-gradient-to-br from-sky-50 via-purple-50 to-slate-50 rounded-2xl p-8 md:p-12 shadow-lg border border-slate-200">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-sky-600 to-purple-600 bg-clip-text text-transparent">
                Your Personal AI Real Estate Agent
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-6">
              Buy, sell, rent, or invest in properties with AI-powered guidance,
              blockchain transparency, and comprehensive market insights—all in one place.
            </p>
            <div className="flex flex-wrap gap-4 text-sm md:text-base">
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm">
                <span className="text-2xl">🤖</span>
                <span className="font-medium text-slate-700">AI-Powered Search</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm">
                <span className="text-2xl">⛓️</span>
                <span className="font-medium text-slate-700">Blockchain Verified</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm">
                <span className="text-2xl">💰</span>
                <span className="font-medium text-slate-700">Fractional Investing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Listings Grid */}
      <section className="main-container pb-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8">
        {listings.map((listing) => {
          const hasFavorited = favorites.includes(listing.id);
          return (
            <ListingCard
              key={listing.id}
              data={listing}
              hasFavorited={hasFavorited}
            />
          );
        })}
        {nextCursor ? (
          <Suspense fallback={<></>}>
            <LoadMore
              nextCursor={nextCursor}
              fnArgs={searchParams}
              queryFn={getListings}
              queryKey={["listings", searchParams]}
              favorites={favorites}
            />
          </Suspense>
        ) : null}
      </section>
    </>
  );
};

export default Home;
