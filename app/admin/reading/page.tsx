import { Admin } from "@/components/features/admin";

const AdminReadingPage = () => (
  <div className="flex flex-col gap-6">
    <Admin.ReadingManager />
    <Admin.SharedWordManager />
    <Admin.WordMeaningManager />
    <Admin.WordNoteManager />
  </div>
);

export default AdminReadingPage;
