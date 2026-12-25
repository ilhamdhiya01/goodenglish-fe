import { redirect } from "next/navigation";

import { ROUTES } from "@/routes";

/** Pintu ke aplikasi. Alamat menunya sendiri tidak berubah. */
const AppPage = () => redirect(ROUTES.PLAN);

export default AppPage;
