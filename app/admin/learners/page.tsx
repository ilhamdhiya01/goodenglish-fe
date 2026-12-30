import { Admin } from "@/components/features/admin";

const AdminLearnersPage = () => (
  <div className="flex flex-col gap-4">
    <Admin.LandingSummary />
    <Admin.LearnerOverview />
  </div>
);

export default AdminLearnersPage;
