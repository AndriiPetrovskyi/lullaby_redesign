"use client";

// Shared by the product page's buy buttons (see BuyContext.jsx).
import { createContext, useContext } from "react";

export const NOTE_MAX_LENGTH = 100;

export const BuyContext = createContext(null);

export const useBuy = () => useContext(BuyContext);
