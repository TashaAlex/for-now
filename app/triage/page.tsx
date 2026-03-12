import TriageForm from "@/components/TriageForm";

export default function TriagePage() {
  return (
    <main style={{ minHeight: "100vh", padding: "3rem 1.5rem" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <TriageForm />
      </div>
    </main>
  );
}