"use client";
import { useSyncExternalStore } from "react";
import { leer, leerInicial, suscribir } from "./motor";

export const useMotor = () => useSyncExternalStore(suscribir, leer, leerInicial);
