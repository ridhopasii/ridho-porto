import { CURATED_CAREERS } from "./curated";
import { CareerProps } from "../types/careers";

export const CAREERS: CareerProps[] = CURATED_CAREERS.map((career) => ({
  ...career,
  logo: career.logo,
}));
