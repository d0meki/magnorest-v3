import { PersonalData } from "@/interfaces/dataPersonal.interface";

export const obtenerDataPersonal = (): PersonalData | null => {
  const user = localStorage.getItem("User");
  if (!user) return null;

  try {
    const parsed = JSON.parse(user);

    if (!parsed.user_id || !parsed.name) return null;

    return parsed as PersonalData;
  } catch {
    return null;
  }
};
