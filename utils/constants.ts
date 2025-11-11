import { MdOutlineVilla, MdApartment, MdHouse, MdHomeWork } from "react-icons/md";
import { BsBuilding, BsHouseDoor } from "react-icons/bs";
import { HiOutlineOfficeBuilding } from "react-icons/hi";
import { IoDiamond } from "react-icons/io5";
import { GiModernCity, GiHouseKeys } from "react-icons/gi";
import { FaWarehouse, FaCity, FaStore } from "react-icons/fa";
import { RiCommunityLine } from "react-icons/ri";
import { TbBuildingEstate } from "react-icons/tb";

export const categories = [
  {
    label: "Single Family",
    icon: BsHouseDoor,
    description: "Detached single-family homes perfect for families",
  },
  {
    label: "Condo",
    icon: MdApartment,
    description: "Modern condominiums with amenities",
  },
  {
    label: "Townhouse",
    icon: MdHouse,
    description: "Multi-story townhouses with shared walls",
  },
  {
    label: "Multi-Family",
    icon: BsBuilding,
    description: "Investment properties with multiple units",
  },
  {
    label: "Luxury",
    icon: IoDiamond,
    description: "Premium luxury properties with high-end finishes",
  },
  {
    label: "New Construction",
    icon: GiModernCity,
    description: "Brand new construction homes and buildings",
  },
  {
    label: "Commercial",
    icon: HiOutlineOfficeBuilding,
    description: "Office spaces and commercial buildings",
  },
  {
    label: "Retail",
    icon: FaStore,
    description: "Retail spaces and storefronts",
  },
  {
    label: "Industrial",
    icon: FaWarehouse,
    description: "Warehouses and industrial properties",
  },
  {
    label: "Land",
    icon: TbBuildingEstate,
    description: "Vacant land and lots for development",
  },
  {
    label: "Mixed-Use",
    icon: MdHomeWork,
    description: "Properties combining residential and commercial",
  },
  {
    label: "Vacation Home",
    icon: GiHouseKeys,
    description: "Second homes and vacation properties",
  },
  {
    label: "Senior Living",
    icon: RiCommunityLine,
    description: "Properties in senior living communities",
  },
  {
    label: "Investment",
    icon: FaCity,
    description: "Fractional ownership investment opportunities",
  },
  {
    label: "Modern Villa",
    icon: MdOutlineVilla,
    description: "Contemporary luxury villas and estates",
  },
];

export const LISTINGS_BATCH = 16;

// Transaction types for Otto Properties
export const transactionTypes = [
  {
    label: "Buy",
    value: "buy",
    description: "Purchase your dream property",
  },
  {
    label: "Sell",
    value: "sell",
    description: "List your property for sale",
  },
  {
    label: "Rent",
    value: "rent",
    description: "Find rental properties or list yours",
  },
  {
    label: "Invest",
    value: "invest",
    description: "Fractional ownership opportunities",
  },
];

export const menuItems = [
  {
    label: "My Inquiries",
    path: "/trips",
  },
  {
    label: "My Favorites",
    path: "/favorites",
  },
  {
    label: "My Messages",
    path: "/reservations",
  },
  {
    label: "My Properties",
    path: "/properties",
  },
  {
    label: "My Investments",
    path: "/investments",
  },
];
